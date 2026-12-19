// Final scope, kept separate from the original bank. All examples are rewritten.
const finalAreas=[
{n:4,title:"凝固與晶體缺陷",en:"Solidification & Crystal Imperfections",pages:"B p.3–61",focus:[
["成核、成長與過冷","Nucleation, growth & undercooling","均質成核在液體內部發生；異質成核常在模壁或雜質表面，能障較低。過冷越大，臨界半徑越小。","p.4–16"],
["固溶體與缺陷判別","Solid solutions & defects","置換式占正常格點，間隙式占空隙。Hume–Rothery 四條件：尺寸差約小於 15%、晶體結構相同、電負度相近、價數相近。空位與自我間隙為點缺陷；差排為線缺陷；晶界、雙晶、疊差、自由表面為面缺陷。","p.17–43"],
["差排、疊差與晶粒","Dislocations, stacking faults & grains","純刃狀 b ⟂ 差排線；純螺旋 b ∥ 差排線（可同向或反向）；本質疊差缺層、外質疊差多層。ASTM 編號大代表晶粒細，倍率平方換算。","p.32–50"],
["儀器訊號","Microscopy signals","SEM：二次電子與表面形貌；TEM：穿透薄片的電子，可作內部成像及繞射；HRTEM：晶格條紋；STM：穿隧電流；AFM：探針受力。XRD 用繞射分析長程晶體結構，一般 AFM 不直接取代體相繞射。","p.51–58"]],formula:[
["成核","ΔG(r)=4πr²γ+(4πr³/3)ΔGᵥ；r*=2γTₘ/(ΔHfΔT)；ΔG*=4πγ(r*)²/3","γ：界面能；ΔGᵥ<0：單位體積自由能變化；ΔHf：熔化潛熱/體積；Tₘ：熔點(K)，ΔT：過冷度(K)；r*：臨界半徑。","同一長度單位！r(nm)×10⁻⁷=r(cm)。"],
["臨界晶核原子數","N ≈ (4πr*³/3)/(a³/n)","a：晶格常數；n：每晶胞原子數，FCC=4。","先把晶核體積與每原子等效體積換成同單位。"],
["原子尺寸差","δ=|Rsolute−Rsolvent|/Rsolvent×100%","Rsolute：溶質半徑；Rsolvent：溶劑半徑。","分母是母材。"],
["ASTM 晶粒度","N₁₀₀=Nₘ(M/100)²；G=1+log₂(N₁₀₀)","M：照片倍率；Nₘ：每平方英吋的晶粒數；G：晶粒度編號。","先換到 100×；倍率不是只乘一次。"],
["FCC 八面體空隙、純刃狀差排","r=0.414R；b·u=0，n·u=0","R：母材原子半徑；r：可容納的最大間隙原子半徑；u：差排線；n：晶面法向。","純刃狀線方向可由叉積求；先核對 b 是否在指定滑移面。"]]},
{n:5,title:"熱活化與固體擴散",en:"Thermally Activated Processes & Diffusion",pages:"B p.62–98",focus:[
["熱活化與空位","Thermal activation & vacancies","溫度愈高，跨越活化能障的原子比例通常愈大；平衡空位數增加。常用 k（每粒子 eV/K）和 R（每莫耳 J/mol·K）不可混用。","p.63–71"],
["擴散機制與係數","Diffusion mechanisms","置換原子藉空位；小原子可作間隙擴散。Kirkendall 效應源於兩種元素的擴散速率不同。溫度、晶體結構、缺陷及濃度都可影響 D。","p.72–81"],
["穩態與非穩態","Steady vs non-steady state","Fick 一定律求通量（濃度梯度）；二定律描述濃度對時間的變化。由質量守恆 ∂C/∂t=−∂J/∂x 代入第一定律，D 為常數時即得第二定律。","p.78–84"],
["滲碳與摻雜","Carburizing & doping","圈出 initial = C₀、surface = Cₛ、at depth = Cₓ；先確認半無限固體、表面濃度固定、起始均勻。題目問時間、濃度或深度，用同一 erf 式變形。","p.84–92"],
["兩溫度題","Two-temperature Arrhenius problems","先把兩個 T 轉為 K，消去 D₀ 求 Q，再回代求 D₀，最後代入第三個溫度。不要照抄歷屆手寫答案。","p.93–98"]],formula:[
["平衡空位／活化比例","Nᵥ=NC exp(−Eᵥ/kT)；N=ρNₐ/M","C：前因子（若題設=1）；Eᵥ：eV；k=8.62×10⁻⁵ eV/K；ρ：g/m³；M：g/mol；Nₐ=6.022×10²³ mol⁻¹。","Cu ρ=8.96×10⁶ g/m³，N≈8.49×10²⁸ sites/m³；p.67 的 8.94 疑為數字誤植，按原始數據驗算。"],
["擴散係數與活化能","D=D₀e^(−Q/RT)；Q=R ln(D₂/D₁)/(1/T₁−1/T₂)；D₀=D₁e^(Q/RT₁)","D,D₀：m²/s；Q：J/mol；R=8.314 J/(mol·K)；T=°C+273.15。","1300°C=1573.15 K；kJ/mol ×1000，ln 不是 log₁₀。"],
["跳躍模型","D=ℓ²/(6τ)=αa²/τ","ℓ：每次三維隨機跳躍距離；τ：平均停留時間；a：晶格常數；α：幾何因子。","FCC 八面體間隙 ℓ=a/√2，得到 α=1/12。"],
["Fick 一、二定律","J=−D∂C/∂x；∂C/∂t=D∂²C/∂x²（D 恆定）","J：擴散通量；C：濃度；x：距離；t：時間。","J 的負號不能漏；若 D 變動，二定律須寫 ∂(D∂C/∂x)/∂x。"],
["非穩態 erf 解","y=(Cₛ−Cₓ)/(Cₛ−C₀)=erf(z)；z=x/(2√Dt)","C₀：初始；Cₛ：表面；Cₓ：x 深度濃度；t=x²/(4Dz²)；Cₓ=Cₛ−(Cₛ−C₀)erf(z)。","x(mm)×10⁻³=m；D(cm²/s)×10⁻⁴=m²/s；小時×3600=s。查表內插求 z。"]]},
{n:6,title:"6.1 金屬與合金加工",en:"Processing of Metals and Alloys",pages:"B p.100–112",focus:[
["熱加工／冷加工","Hot vs cold working","分界是再結晶溫度，並非室溫或熔點；冷加工產生加工硬化，熱加工時無應變組織可持續形成。退火可使金屬軟化（這裡只考定義）。","p.100–104"],
["軋延、擠製、鍛造","Rolling, extrusion, forging","軋延：滾輪壓薄板材；擠製：以壓力推材料通過模口；直接擠製的材料流動方向與推桿相同，間接擠製反向；鍛造：錘擊或壓力塑形。","p.102–108"],
["拉線、深衝與鑄造","Wire drawing, deep drawing & casting","拉線：拉金屬線通過模具減小截面；深衝：平板沖成杯狀；鑄造：熔融金屬填入模具後凝固。","p.101、109–112"],
["冷加工率","Percent cold reduction","固定寬度板材比較厚度，圓線比較直徑平方；連續兩次加工要從最初面積算到最終面積。","p.105–111"]],formula:[
["板材（寬度不變）","%CW=(t₀−tf)/t₀×100%","t₀：初始厚度；tf：最終厚度。","兩次冷軋時可用 t₀=t₁/(1−p₁)。p₁ 為小數。"],
["圓線／圓棒截面縮減","%CW=(A₀−Af)/A₀×100%=[1−(df/d₀)²]×100%","A：截面積；d：直徑；下標 0、f 為初始、最終。","不可直接用直徑差除以原直徑。"],
["多次縮減","p總=1−(1−p₁)(1−p₂)","p₁、p₂：各次縮減比例（小數）。","不能將各次百分比直接相加。"]]}
];
const finalTopics6=new Set(["冷加工率","多次冷軋","熱加工分界","單次冷軋","圓棒截面縮減","加工法辨別","加工原理","退火與鑄造","逆推冷加工"]);
const inFinal=q=>q.ch===4||q.ch===5||(q.ch===6&&finalTopics6.has(q.topic));

mc(4,"離子晶體缺陷","",[
["陽離子離開原格點，進入間隙，形成什麼缺陷？","A cation leaves its lattice site and occupies an interstitial site. Which defect?",["Frenkel 弗倫克爾","Schottky 蕭特基","Edge dislocation 刃狀差排"],0,["格點留下空位，同時產生一個間隙離子。","這是 Frenkel 成對點缺陷；不改變總電荷。"]],
["在典型 1:1 離子晶體中，正負離子各缺一個，以維持電中性，屬於哪種缺陷？","In a 1:1 ionic crystal, one cation and one anion vacancy preserve charge neutrality. Which defect?",["Schottky","Frenkel","Twin boundary 雙晶界"],0,["兩種異號離子同時缺失。","這是 Schottky 缺陷，屬於點缺陷。"]]]);
mc(4,"儀器比較","",[
["哪一種儀器以探針與表面間的穿隧電流成像？","Which microscope uses tunneling current between tip and surface?",["TEM","SEM","STM","AFM"],2,["STM = Scanning Tunneling Microscope。","STM 測穿隧電流；AFM 測探針受力，SEM/TEM 使用電子束訊號。"]],
["若要直接研究薄試片的晶體繞射圖樣，哪個更合適？","Which instrument can examine electron diffraction from a thin specimen?",["AFM","TEM","光學顯微鏡 Optical microscope"],1,["TEM 的電子穿過薄試片並被晶格繞射。","其選區電子繞射可分析晶體結構；一般 AFM 主要量測局部表面。"]]]);
mc(4,"晶界與體積缺陷","",[
["哪一組對應正確？","Which defect classification is correct?",["晶界 2D，孔洞 3D Grain boundary 2D, void 3D","晶界 0D，孔洞 1D","差排 2D，空位 3D"],0,["晶界是晶粒接觸所形成的面。","孔洞是三維體積缺陷；差排是線、空位是點。"]],
["雙晶界兩側的晶體排列有何特徵？","What feature characterizes the crystal arrangements on either side of a twin boundary?",["鏡像關係 Mirror symmetry","完全無序 Random","都是液態 Both liquid"],0,["Twin boundary 是特殊介面。","兩側晶體結構具有鏡像關係。"]]]);
num(4,"臨界晶核原子數","B p.11 · 例 4.1 (b)",[[.97,.361,4],[1.2,.40,4]].map(([r,a,n])=>{let v=4*Math.PI*r**3/3/(a**3/n);return [`球形 FCC 臨界晶核半徑 ${r} nm，晶格常數 ${a} nm。估算此晶核包含幾個原子？`,`A spherical FCC critical nucleus has radius ${r} nm and lattice parameter ${a} nm. Estimate its number of atoms.`,v,[`晶核體積 V=4πr³/3=${f(4*Math.PI*r**3/3)} nm³。`,`FCC 每晶胞4原子，每原子的等效體積 a³/4=${f(a**3/4)} nm³。`,`N=V/(a³/4)≈${f(v)}，約 ${Math.round(v)} 顆；題目容許近似。`]]}),"atoms");
num(4,"原子尺寸差","",[[.128,.133],[.128,.175]].map(([a,b])=>{let p=Math.abs(b-a)/a*100;return [`母材原子半徑 ${a} nm，溶質半徑 ${b} nm。求原子尺寸差百分比。`,`Host radius ${a} nm; solute radius ${b} nm. Find percent size mismatch.`,p,[`尺寸差 δ=|Rsolute−Rsolvent|/Rsolvent×100%。`,`δ=|${b}−${a}|/${a}×100%=${f(p)}%。`,p<15?"小於約15%，尺寸條件有利。":"大於約15%，通常較不利於廣泛置換固溶。"]]}),"%" );
mc(5,"自擴散與 Kirkendall","",[
["置換原子透過空位自擴散的活化能包含哪些部分？","What contributions make up vacancy-mediated self-diffusion activation energy?",["僅形成空位 Only vacancy formation","形成空位＋原子遷移 Vacancy formation + migration","僅晶粒成長 Only grain growth"],1,["置換式自擴散首先需要空位。","原子還要跨越遷移能障，所以總活化能包含空位形成與遷移。"]],
["Kirkendall 效應的標記面移動主要反映什麼？","What does marker displacement in the Kirkendall effect reveal?",["兩元素本徵擴散速率不相等 Unequal intrinsic diffusivities","相同擴散速率 Equal diffusivities","擴散完全停止 No diffusion"],0,["兩元素互相擴散，若本徵速率不同，會有淨原子通量差。","惰性標記面可移動。"]]]);
num(5,"平衡空位比例","",[[500,.90],[700,1.10]].map(([T,E])=>{let p=Math.exp(-E/(8.62e-5*(T+273.15)));return [`金屬在 ${T}°C，空位形成能 ${E} eV、C=1，k=8.62×10⁻⁵ eV/K。求空位比例 Nᵥ/N（小數，不是百分比）。`,`Find the vacancy fraction at ${T}°C for formation energy ${E} eV and C=1.`,p,[`T=${T+273.15} K。`,`Nᵥ/N=exp(−Eᵥ/kT)=exp[−${E}/(8.62×10⁻⁵×${T+273.15})]。`,`比例=${p.toExponential(4)}，不需乘100。`]]}),"");
num(5,"滲碳查表時間","B p.85–86",[[.25,.6,.45,.25,3e-7],[.1,.7,.4,.4,2e-7]].map(([c0,cs,cx,x,Dcm])=>{let D=Dcm*1e-4,y=(cs-cx)/(cs-c0),z=invErf(y),t=(x*1e-3)**2/(4*D*z*z);return [`鋼初始 ${c0}% C，表面固定 ${cs}%，深度 ${x} mm 欲達 ${cx}%，D=${Dcm.toExponential()} cm²/s。求時間（秒）。可利用下方 erf 查表。`,`Find the time to reach the specified carbon concentration at depth ${x} mm; D is given in cm²/s.`,t,[`D=${Dcm.toExponential()}×10⁻⁴=${D.toExponential()} m²/s；x=${x*1e-3} m。`,`y=(${cs}−${cx})/(${cs}−${c0})=${f(y)}；查表內插得 z≈${f(z)}。`,`t=x²/(4Dz²)=${f(t)} s。`]]}),"s");
num(5,"滲碳濃度","",[[.2,.9,.5,5,1.28e-11],[.1,.8,.4,3,2e-11]].map(([c0,cs,x,h,D])=>{let z=x*1e-3/(2*Math.sqrt(D*h*3600)),e=erf(z),v=cs-(cs-c0)*e;return [`初始 ${c0}% C 的鋼固定表面 ${cs}% C，D=${D.toExponential()} m²/s，經 ${h} 小時後，深度 ${x} mm 的含碳量為多少 %？可利用下方 erf 查表。`,`After ${h} h at fixed surface concentration and given D, determine carbon percent at depth ${x} mm.`,v,[`t=${h}×3600=${h*3600} s；x=${x*1e-3} m。`,`z=x/(2√Dt)=${f(z)}；erf(z)≈${f(e)}。`,`Cₓ=Cₛ−(Cₛ−C₀)erf(z)=${f(v)}%。`]]}),"%");
num(5,"擴散深度","",[[0,1e24,1e22,3,7e-17],[0,1e24,1e23,4,3e-16]].map(([c0,cs,cx,h,D])=>{let y=(cs-cx)/(cs-c0),z=invErf(y),x=2*z*Math.sqrt(D*h*3600)*1e6;return [`晶圓起初沒有溶質，表面濃度固定為 ${cs.toExponential()} atoms/m³，D=${D.toExponential()} m²/s。經 ${h} 小時，濃度 ${cx.toExponential()} atoms/m³ 出現在何深度（μm）？`,`Initially solute-free wafer: given surface concentration, diffusivity and time, find depth at the target concentration in μm.`,x,[`C₀=0，y=(Cₛ−Cₓ)/(Cₛ−C₀)=${y}。`,`查 erf 表得 z≈${f(z)}；t=${h*3600} s。`,`x=2z√Dt=${(x*1e-6).toExponential(4)} m=${f(x)} μm。`]]}),"μm");
num(6,"單次冷軋","B p.105",[[.120,.040,"in"],[5,3.5,"mm"]].map(([a,b,u])=>[`板材在寬度不變時從厚度 ${a} ${u} 冷軋到 ${b} ${u}，冷作縮減率是多少 %？`,`With constant width, a sheet is cold rolled from ${a} ${u} to ${b} ${u}. Find percent reduction.`,(1-b/a)*100,[`A₀=w t₀、Af=w tf；固定寬度可消去 w。`,`%CW=(${a}−${b})/${a}×100%=${f((1-b/a)*100)}%。`]]),"%");
num(6,"圓棒截面縮減","B p.110",[[.500,.343,"in"],[8,5,"mm"]].map(([a,b,u])=>[`圓形試片原直徑 ${a} ${u}，最後截面直徑 ${b} ${u}。求截面縮減百分比。`,`A round specimen changes diameter from ${a} ${u} to ${b} ${u}. Calculate percent area reduction.`,(1-(b/a)**2)*100,["A=πd²/4，因此面積比為直徑比的平方。",`縮減率=[1−(${b}/${a})²]×100%=${f((1-(b/a)**2)*100)}%。`]]),"%");
mc(6,"加工法辨別","",[
["以高壓推金屬穿過模具開口來縮小截面，稱為何種加工？","Which forming process pushes a metal through a die under pressure?",["Wire drawing 拉線","Extrusion 擠製","Deep drawing 深衝","Forging 鍛造"],1,["題幹動詞是 push/force through a die。","擠製以壓力推送；拉線是從出口牽拉。"]],
["由平板製成圓筒杯狀容器，最典型的是？","Which process forms a flat metal sheet into a cylindrical cup?",["Rolling 軋延","Deep drawing 深衝","Wire drawing 拉線","Casting 鑄造"],1,["深衝以沖頭把薄板拉入模具。","拉線製造長線材；軋延主要壓薄板材。"]],
["以錘擊或壓力改變金屬形狀的加工稱為？","Which process shapes metal by hammering or pressing?",["Forging 鍛造","Carburizing 滲碳","Wire drawing 拉線"],0,["Hammered or pressed 是鍛造的關鍵。","滲碳主要是擴散；拉線以牽引通過模具。"]],
["金屬線靠牽引通過一個或多個錐形模具，稱為？","Which process pulls wire stock through tapered dies?",["Extrusion 擠製","Wire drawing 拉線","Casting 鑄造"],1,["Pull/draw through a die 是拉線的關鍵。","擠製主要施加推力，鑄造是熔液凝固。"]]]);
mc(6,"加工原理","",[
["直接擠製時金屬主要流動方向與推桿運動方向如何？","In direct extrusion, how does material flow relative to ram motion?",["相同 Same direction","相反 Opposite direction","垂直 Perpendicular"],0,["直接擠製：推桿將坯料推向固定模口。","金屬流動與推桿同向；間接擠製時相反。"]],
["將金屬通過兩個旋轉滾輪，使厚度減小，是哪個加工？","Which operation reduces metal thickness between rotating rolls?",["Forging 鍛造","Rolling 軋延","Deep drawing 深衝"],1,["Rolls 滾輪對板材施加壓力。","軋延能降低厚度、延長板材。"]]]);
mc(6,"退火與鑄造","",[
["冷加工後要使金屬軟化，講義 p.103 所說的熱處理是？","Which heat treatment is used to soften a cold-worked metal?",["Annealing 退火","Cold rolling 冷軋","Wire drawing 拉線"],0,["冷加工會造成加工硬化。","退火是一種可使金屬軟化的熱處理。"]],
["熔融金屬填滿模具後凝固成形，屬何者？","Which process forms a component by solidifying molten metal in a mold?",["Casting 鑄造","Rolling 軋延","Forging 鍛造"],0,["題目描述先熔融，再填入模具凝固。","這是鑄造，不是以固態塑性變形為主的成形方法。"]]]);
num(6,"逆推冷加工","",[[40,3],[25,4.5]].map(([p,t])=>[`板材經 ${p}% 冷軋後厚度為 ${t} mm（寬度不變）。原厚度是多少 mm？`,`After ${p}% cold rolling, sheet thickness is ${t} mm at constant width. Find original thickness.`,t/(1-p/100),[`%CW=(1−tf/t₀)×100%；tf/t₀=1−${p}/100。`,`t₀=${t}/(1−${p}/100)=${f(t/(1-p/100))} mm。`]]),"mm");
