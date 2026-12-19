(() => {
"use strict";
const studySyncConfig = {
  url: 'https://agxikiclneyljsdgdrls.supabase.co',
  publishableKey: 'sb_publishable_cL3DgdVLyRchYEnSOQgbAQ_aZzm8vwz'
};
const bridge=window.MaterialsCloudBridge, $=id=>document.getElementById(id);
const dialog=$("cloudDialog"), message=$("cloudMessage"), form=$("cloudForm");
let mode="login", client=null, owner=null, deviceId=null, running=null, pending=false, timer, loggingOut=false, ready=false;
const status=(s)=>{message.textContent=s;if(owner)bridge.setStatus(s)};
const fail=()=>status("雲端連線或資料表暫時不可用；請保留此瀏覽器並備份紀錄，再試一次。");
const updateMode=m=>{mode=m;document.querySelectorAll("[data-cloud-mode]").forEach(b=>b.classList.toggle("selected",b.dataset.cloudMode===m));$("cloudConfirmRow").hidden=m!=="register";$("cloudConfirm").required=m==="register";$("cloudPassword").autocomplete=m==="register"?"new-password":"current-password";$("cloudPassword").minLength=m==="register"?8:1;$("cloudSubmit").textContent=m==="register"?"註冊雲端帳號":"登入並記住此裝置";$("cloudPassword").value=$("cloudConfirm").value=""};
function sourceHint(){const src=bridge.source();$("cloudMigrationHint").textContent="此瀏覽器的舊本機紀錄（"+src.name+"）有 "+src.count+" 題作答紀錄；若是你的紀錄，可手動合併至目前雲端帳號。";$("cloudMigrate").disabled=!src.count}
function sessionChanged(session){
 const user=session?.user;
 if(user&&owner!==user.id){try{bridge.enter(user);owner=user.id; $("cloudUser").textContent="已登入："+(user.email||"");$("cloudSignedOut").hidden=true;$("cloudSignedIn").hidden=false;sourceHint();status("正在讀取雲端紀錄…");sync()}catch{fail()}}
 else if(!user&&owner){owner=null;bridge.leave();$("cloudSignedOut").hidden=false;$("cloudSignedIn").hidden=true;status("請登入雲端帳號。")}
}
const equivalent=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
async function syncOnce(id){
 const {data,error}=await client.from("materials_study_devices").select("device_id,snapshot").eq("user_id",id);
 if(error)throw error;if(owner!==id)return false;
 const rows=data||[];
 for(const row of rows){if(row.snapshot&&typeof row.snapshot==="object"&&!Array.isArray(row.snapshot))bridge.merge(row.snapshot)}
 const snap=bridge.get(), own=rows.find(r=>r.device_id===deviceId);
 if(!own||!equivalent(bridge.normalize(own.snapshot),bridge.normalize(snap))){
  if(owner!==id)return false;
  const {error:writeError}=await client.from("materials_study_devices").upsert({user_id:id,device_id:deviceId,snapshot:snap,updated_at:new Date().toISOString()},{onConflict:"user_id,device_id"});
  if(writeError)throw writeError;
 }
 if(owner!==id)return false;
 status("✓ 已同步 "+new Date().toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit",second:"2-digit"}));return true;
}
function sync(){if(!owner||!client)return Promise.resolve(false);if(running){pending=true;return running}const id=owner;status("正在同步…");running=(async()=>{let ok=false;do{pending=false;try{ok=await syncOnce(id)}catch{if(owner===id)fail();ok=false;break}}while(pending&&owner===id);return ok})().finally(()=>{running=null;if(pending&&owner&&!loggingOut){pending=false;sync()}});return running}
const schedule=()=>{if(!owner)return;pending=Boolean(running);clearTimeout(timer);status("待同步…");timer=setTimeout(sync,600)};
bridge.onChange(schedule);
$("cloudBtn").onclick=()=>{dialog.showModal();if(owner)sourceHint();if(owner&&!loggingOut)sync()};
$("closeCloud").onclick=()=>dialog.close();
document.querySelectorAll("[data-cloud-mode]").forEach(b=>b.onclick=()=>updateMode(b.dataset.cloudMode));
form.onsubmit=async e=>{e.preventDefault();if(!ready){status("雲端服務尚未連線，請重新整理後再試。");return}const email=$("cloudEmail").value.trim(),password=$("cloudPassword").value; if(mode==="register"&&password!==$("cloudConfirm").value){status("兩次密碼不相同。");return}$("cloudSubmit").disabled=true;status("正在處理…");
 try{const result=mode==="register"?await client.auth.signUp({email,password,options:{emailRedirectTo:"https://kiyu0112tw-netizen.github.io/materials-study/"}}):await client.auth.signInWithPassword({email,password});if(result.error){status(mode==="register"?"註冊未成功，請確認信箱、密碼或稍後再試。":"登入未成功，請確認雲端帳號密碼及信箱驗證。");return}if(result.data.session)sessionChanged(result.data.session);else status("註冊已送出，請檢查信箱完成驗證，再回來登入。");}
 catch{status("無法連線，請稍後重試。")}finally{$("cloudSubmit").disabled=false;$("cloudPassword").value=$("cloudConfirm").value=""}
};
$("cloudSyncNow").onclick=()=>sync();
$("cloudMigrate").onclick=async()=>{if(!owner)return; const src=bridge.source();if(!src.count||!confirm("將此瀏覽器的 "+src.name+" 紀錄合併到目前雲端帳號？原本的本機紀錄不會刪除。請確認是你自己的紀錄。"))return;bridge.merge(src.data);await sync()};
$("cloudLogout").onclick=async()=>{if(!owner||loggingOut)return;loggingOut=true;clearTimeout(timer);$("cloudLogout").disabled=true;try{const ok=await sync();if(!ok&&!confirm("尚未完成同步，登出後未同步紀錄只留在此瀏覽器。確定登出？"))return;const {error}=await client.auth.signOut({scope:"local"});if(error){status("登出未完成，請再試一次。");return}sessionChanged(null)}catch{fail()}finally{loggingOut=false;$("cloudLogout").disabled=false}};
async function init(){
 if(bridge.demo){status("測試模式：雲端連線已停用。");$("cloudSubmit").disabled=true;return}
 try{
  const key="materials-study-cloud-device-v1";deviceId=localStorage.getItem(key);if(!deviceId||!/^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.test(deviceId)){deviceId=crypto.randomUUID();localStorage.setItem(key,deviceId)}
  const {createClient}=await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm");
  client=createClient(studySyncConfig.url,studySyncConfig.publishableKey,{auth:{storageKey:"materials-study-cloud-auth-v1",persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  ready=true;client.auth.onAuthStateChange((_event,session)=>setTimeout(()=>sessionChanged(session),0));
  const {data,error}=await client.auth.getSession();if(error)throw error;if(data.session)sessionChanged(data.session);else status("請登入雲端帳號。")
  setInterval(()=>{if(owner&&!document.hidden&&!running&&!loggingOut)sync()},15000);
  window.addEventListener("online",()=>sync());window.addEventListener("focus",()=>{if(owner&&!running)sync()});document.addEventListener("visibilitychange",()=>{if(!document.hidden&&owner&&!running)sync()});
 }catch{status("無法啟動雲端服務；本機學習仍可使用。請重新整理或檢查網路。")}
}
init();
})();

