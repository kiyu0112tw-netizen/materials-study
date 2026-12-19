// Local-only study profiles. No network requests or shared credentials.
const LocalStudy=(()=>{
  const validIds=new Set(bank.map(q=>q.id));
  const cleanCount=v=>Math.max(0,Math.min(100000000,Math.floor(Number(v)||0)));
  const cleanText=v=>String(v??"").slice(0,200);
  const obj=v=>v&&typeof v==="object"&&!Array.isArray(v);
  function oldCorrect(source){const out={};for(const id of validIds)if(source?.[id]===true)out[id]=true;return out}
  function oldWrong(source){const out={};for(const id of validIds){let w=source?.[id];if(obj(w))out[id]={count:Math.max(1,cleanCount(w.count)),last:cleanText(w.last),mastered:w.mastered===true}}return out}
  function historyFrom(source){const out=new Map();if(Array.isArray(source))for(const e of source){if(!obj(e)||!validIds.has(e.q)||typeof e.id!=="string"||!/^[-a-f0-9]{36}$/.test(e.id)||typeof e.ok!=="boolean"||!Number.isFinite(e.time)||e.time<0||e.time>8640000000000000)continue;if(!out.has(e.id))out.set(e.id,{id:e.id,q:e.q,ok:e.ok,answer:cleanText(e.answer),time:e.time})}return [...out.values()].sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id))}
  function normalize(data={}){
    if(!obj(data))throw Error("格式錯誤");
    if(!Object.keys(data).length)data={correct:{},wrong:{},attempts:0};
    if(data.version!==2&&!obj(data.correct)&&!obj(data.wrong))throw Error("格式錯誤");
    const v2=data.version===2;
    const legacyCorrect=oldCorrect(v2?data.legacyCorrect:data.correct);
    const legacyWrong=oldWrong(v2?data.legacyWrong:data.wrong);
    const legacyAttempts=cleanCount(v2?data.legacyAttempts:data.attempts);
    const history=historyFrom(v2?data.history:[]);
    const correct={...legacyCorrect},wrong=oldWrong(legacyWrong);
    for(const e of history){if(e.ok){correct[e.q]=true;if(wrong[e.q])wrong[e.q].mastered=true}else{const w=wrong[e.q]||{count:0,last:"",mastered:false};w.count++;w.last=e.answer;w.mastered=false;wrong[e.q]=w}}
    return {version:2,legacyCorrect,legacyWrong,legacyAttempts,history,correct,wrong,attempts:legacyAttempts+history.length,chapter:[1,2,3,4,5,6].includes(data.chapter)?data.chapter:4}
  }
  function merge(a,b){a=normalize(a);b=normalize(b);const legacyWrong=oldWrong(a.legacyWrong);for(const [id,w] of Object.entries(b.legacyWrong)){const prev=legacyWrong[id];if(!prev)legacyWrong[id]={...w};else legacyWrong[id]={count:Math.max(w.count,prev.count),last:prev.count>=w.count?prev.last:w.last,mastered:prev.mastered&&w.mastered}}
    return normalize({version:2,legacyCorrect:{...a.legacyCorrect,...b.legacyCorrect},legacyWrong,legacyAttempts:Math.max(a.legacyAttempts,b.legacyAttempts),history:[...a.history,...b.history],chapter:a.chapter})
  }
  const randomId=()=>crypto.randomUUID();
  function record(state,q,ok,answer){return normalize({...state,history:[...state.history,{id:randomId(),q,ok,answer:cleanText(answer),time:Date.now()}]})}
  const attempted=(s,id)=>Boolean(s.correct[id]||s.wrong[id]);
  const status=(s,id)=>s.wrong[id]&&!s.wrong[id].mastered?"wrong":s.correct[id]||s.wrong[id]?.mastered?"correct":"new";
  function summary(s,questions){const ids=new Set(questions.map(q=>q.id)),events=s.history.filter(e=>ids.has(e.q)),right=events.filter(e=>e.ok).length;return {total:questions.length,answered:questions.filter(q=>attempted(s,q.id)).length,correct:questions.filter(q=>s.correct[q.id]).length,pending:questions.filter(q=>status(s,q.id)==="wrong").length,count:events.length,right,rate:events.length?Math.round(right/events.length*100):null}}
  function makeStore(base,local,session){
    const registryKey=base+":profiles-v1",activeKey=base+":active-v1";
    const read=(storage,key,fallback)=>{const raw=storage.getItem(key);return raw===null?fallback:JSON.parse(raw)};
    const profiles=()=>{let p=read(local,registryKey,[]);if(!Array.isArray(p))throw Error("帳號資料格式不正確");return p.filter(x=>obj(x)&&typeof x.name==="string"&&typeof x.id==="string"&&/^[-a-f0-9]{36}$/.test(x.id)&&typeof x.salt==="string"&&typeof x.hash==="string")};
    const key=id=>id?base+":profile:"+id:base;
    const load=id=>normalize(read(local,key(id),{}));
    const write=(id,s)=>{const next=merge(normalize(s),load(id));local.setItem(key(id),JSON.stringify(next));return next};
    const active=()=>{let id=session.getItem(activeKey)||local.getItem(activeKey);return profiles().find(p=>p.id===id)||null};
    const remember=(id,persist)=>{session.setItem(activeKey,id);if(persist)local.setItem(activeKey,id);else local.removeItem(activeKey)};
    const logout=()=>{local.removeItem(activeKey);session.removeItem(activeKey)};
    const nameKey=s=>s.trim().normalize("NFKC").toLowerCase();
    const hex=buf=>[...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,"0")).join("");
    async function digest(password,salt){const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveBits"]);return hex(await crypto.subtle.deriveBits({name:"PBKDF2",salt:new TextEncoder().encode(salt),iterations:310000,hash:"SHA-256"},key,256))}
    async function register(name,password,persist,copyGuest){
      name=name.trim();const normalized=nameKey(name);
      if(!/^[\p{L}\p{N}_.-]{2,32}$/u.test(normalized))throw Error("帳號須為 2–32 個文字、數字、底線、點或連字號。");
      if(password.length<8||password.length>128)throw Error("請設定 8–128 字元的網站專用密碼。");
      if(profiles().some(p=>nameKey(p.name)===normalized))throw Error("這個帳號已在此瀏覽器註冊，請登入。");
      const salt=hex(crypto.getRandomValues(new Uint8Array(16))),hash=await digest(password,salt),p={id:randomId(),name,salt,hash};
      // Recheck after asynchronous hashing to avoid duplicate account names.
      const all=profiles();if(all.some(x=>nameKey(x.name)===normalized))throw Error("這個帳號已存在。");
      write(p.id,copyGuest?load(null):normalize({}));local.setItem(registryKey,JSON.stringify([...all,p]));remember(p.id,persist);return p
    }
    async function login(name,password,persist,copyGuest){const p=profiles().find(x=>nameKey(x.name)===nameKey(name));if(!p)throw Error("此裝置找不到此帳號。請確認原本的瀏覽器，或重新註冊並匯入備份。");if(await digest(password,p.salt)!==p.hash)throw Error("帳號或密碼不正確。");if(copyGuest)write(p.id,merge(load(p.id),load(null)));remember(p.id,persist);return p}
    return {profiles,active,load,write,register,login,logout,key}
  }
  return {normalize,merge,record,attempted,status,summary,makeStore}
})();
