import{m as I,p as w,f as O,b as e,a as L,q as V,l as T}from"./index-BUkyFo6K.js";import{d as F,m as j,n as W,s as G,r as x,a as J}from"./health-DzWpzjDV.js";import{l as B}from"./legView-NGy57EhG.js";import"./preload-helper-ExcqyqRp.js";import"./three.module-DdJfuIKW.js";import"./software-ofdeqlpR.js";const y="https://genent.cals.ncsu.edu/",K=y+"bug-bytes/legs/",U="https://ipm.ucanr.edu/PMG/PESTNOTES/pn7405.html",X=["Araneae","Trombidiformes","Mesostigmata"],Q=["Coleoptera","Neuroptera","Diptera","Hymenoptera","Lepidoptera"],Y=["Odonata","Dermaptera","Orthoptera","Phasmida","Phasmatodea","Mantodea","Blattodea","Thysanoptera"];function _(c,f){if(X.includes(c))return{key:"arachnid",name:"蛛形纲",url:y+"bug-bytes/arthropods/",section:"Arachnida",description:"蜘蛛和螨都属于蛛形纲。不能套用昆虫的变态分类。"};let d=c.toLowerCase();if(!Q.includes(c)&&!Y.includes(c))return null;const l=y+"insect-identification/order-"+d+"/",p="Development";return Q.includes(c)?{key:"complete",name:"完全变态",url:l,section:p,description:"幼虫和成虫之间有蛹期。典型顺序是卵、幼虫、蛹、成虫。"}:{key:"incomplete",name:"不完全变态",url:l,section:p,description:c==="Thysanoptera"?"蓟马的发育比较特殊，后期可出现静止阶段，教材将它归入不完全变态。":"若虫长大后成为成虫，通常没有单独的蛹期。"}}const E={description:"粉虱的最后一个若虫阶段有时被叫作“蛹”。成虫从这个阶段出来。粉虱属于不完全变态。",url:y+"insect-identification/order-hemiptera-suborder-homoptera/"},N=["aphid","mite","fly","larva"],$=["无翅蚜虫","叶螨成体","粉虱","叶螨幼体"],b=["第一对","第二对","第三对","第四对"],ee={躯体:"留意身体两侧的足。",腹部:"在胸部后面。",头部:"找找触角和眼。",胸部:"三对足都连在这里。",口器区:"在身体前端，不是足。",体侧斑:"有些叶螨的身体两侧可见斑块。",眼点:"注意头端附近的红色小点。",复眼:"位于头部两侧。",触角:"头上有一对，不要算成足。",腹管:"在腹部后方，是辨认许多蚜虫的线索。",翅:"放大看看几片翅是怎样叠在一起的。"};function re(c){const f=F("health")||j("health",{item:0,correct:[]}),d=new Set;let l=Math.max(0,N.indexOf(c)),p=!1;I("home",`<div class="lead"><a href="#health">← 病虫害观察</a>　<a href="#ladybird">七星瓢虫 →</a>
  <h1>它有几对足？</h1><p>从身体两侧找出成对的足。别把触角和翅算进去。</p></div>
  <section class="paper scout legStudy">
   <div>
    <div class="scope"><canvas id="specimenLegs" tabindex="0" role="img" aria-label="小动物三维模型，用方向键旋转，Home 键复位，空格逐个查看部位"></canvas><span id="partLabel"></span></div>
    <div class="actions"><button id="topLegs">看背面</button><button id="bellyLegs">看腹面</button>
     <label class="lensZoom">放大<input id="legsZoom" type="range" min="1" max="2" value="1" step=".1" aria-label="放大小动物"></label></div>
    <p class="guide" id="whatPart" role="status"></p>
    <small>拖动旋转，悬停、点按或按空格查看部位。模型分别放大，不能比较实际大小。</small>
   </div>
   <div class="challenge">
    <div class="chips" id="animalTabs">${w(["样本 A","样本 B","样本 C","样本 D"],l,"animal")}</div>
    <h2>左右配成一对</h2>
    <p>转到腹面，从身体的前端往后数。</p>
    <div id="legAnswers" class="chips">${w(["两对","三对","四对"],-1,"answer")}</div>
    <p id="checkLegs" role="status"></p>
    <div id="counted" hidden>
      <div id="legPairs" class="chips"></div>
      <h2 id="legName"></h2><p id="legFact"></p>
      <div id="exploreParts" class="chips"></div>
      <div id="flyCompare" hidden>
       <div class="check" id="flyQuiz"></div>
       <p id="flyReading" hidden></p>
      </div>
      <div id="miteCompare" hidden>
       <div class="row"><strong id="pairScore"></strong><button id="switchStage"></button></div>
       <div id="pairQuiz" hidden>
        <p><strong>叶螨的腹面</strong> · 对照两侧的足</p>
        <div class="miteStages">
         <figure><canvas id="youngMite" role="img" aria-label="样本 D，叶螨刚孵出时有三对足"></canvas><figcaption>D · 初孵幼螨</figcaption></figure>
         <figure><canvas id="adultMite" role="img" aria-label="样本 B，叶螨成体有四对足"></canvas><figcaption>B · 成螨</figcaption></figure>
        </div>
        <div id="countAlong" class="chips" aria-label="对照足的位置"></div>
        <span id="compareTip" role="status"></span>
        <p>只数到三对足，就能断定它是昆虫吗？</p>
        <div class="chips">${w(["能","不能"],-1,"infer")}</div>
        <p id="pairReason" role="status"></p>
       </div>
      </div>
      <div class="actions"><button id="legEvidence" class="primary">记下证据 ＋</button><a id="backToLeaf">回到叶背 →</a></div>
      <span id="legSaved" role="status"></span>
    </div>
    <details class="legSources"><summary>资料来源</summary><div id="legRefs"></div></details>
   </div>
  </section>
  <details class="paper" id="journal"><summary>写观察记录</summary>
   ${O("我的猜想","guess",f.guess,"叶片上的小动物都是昆虫吗？",1)}
   ${W()}</details>`,"数一数足");const u=B(e("specimenLegs"),t=>{const n=t.startsWith("足"),i=t==="全部足",r=i?"全部足":n?b[+t.slice(1)-1]+"足":t;e("partLabel").textContent=r||"样本 "+"ABCD"[l],e("whatPart").textContent=i?"所有足已高亮。试着逐对核对。":n?"两侧同一位置的足会一起亮起。":t?r+" · "+ee[t]:"点一下模型，找找哪些是足。",document.querySelectorAll("[data-hilight]").forEach(s=>s.setAttribute("aria-pressed",String(t===s.dataset.hilight)))}),g=[];function H(){if(g.length)return;for(const[i,r]of[["youngMite","larva"],["adultMite","mite"]]){const s=B(e(i),()=>{},void 0,!0);g.push(s),s.load(r),s.face(!0)}const t=e("countAlong");function n(i){const r=i===4?"全部足":"足"+(i+1);g[0].highlight(i===3?"":r),g[1].highlight(r),[...t.children].forEach((s,C)=>s.setAttribute("aria-pressed",String(i===C))),e("compareTip").textContent=i===3?"从前往后数，只有成螨能数到第四对。":i===4?"两个模型分别放大，只比较足数。":"从前往后数，两边都能找到"+b[i]+"足。"}[...b,"全看"].forEach((i,r)=>{const s=document.createElement("button");s.textContent=i,s.onclick=()=>n(r),t.append(s)}),n(4)}function m(t){e("legsZoom").value=1,u.face(t)}function M(){const t=N[l],n=t==="larva",i=n||t==="mite",r=i?"mite":t,s=t==="mite"?4:3,C=n?"它属于蛛形纲。":i?"它属于蛛形纲。还可以观察体侧斑和眼点。":t==="aphid"?"它是昆虫。腹部后方的一对小管叫腹管，头上的一对细长结构是触角。":"它是昆虫。成虫的两对白翅常遮住了身体，翻到腹面才能看清足。",R=(n?"以叶螨为例，刚孵出的幼螨":$[l]+(i?"":"成体"))+"有"+(s===4?"四":"三")+"对足。"+C,P="以叶螨为例，刚孵出的幼螨有三对足，成螨有四对足。它们都属于蛛形纲。只凭三对足不能判定是昆虫。";let S=!1,k=!1;e("flyCompare").hidden=t!=="fly",e("flyReading").hidden=!0,t==="fly"&&V(e("flyQuiz"),"只看粉虱成虫的白翅，能知道它经历过真正的蛹期吗？",["能","不能"],1,"对。白翅是成虫的特征。查资料才能知道它是怎样长大的。","再想想。模型里能看到它小时候的样子吗？",{onAnswer:a=>{k=a===1,e("flyReading").hidden=!k,e("flyReading").textContent="查资料 · "+E.description}}),e("miteCompare").hidden=!i,e("pairQuiz").hidden=!0,e("pairReason").textContent="";const q=e("pairQuiz").querySelectorAll("button");q.forEach(a=>a.setAttribute("aria-pressed","false")),L(e("pairQuiz"),"infer",a=>{S=a===1,q.forEach((o,h)=>o.setAttribute("aria-pressed",String(a===h))),e("pairReason").textContent=S?P:"再看样本 D。它有三对足，属于哪一纲？"}),e("switchStage").textContent=n?"对照样本 B":"对照样本 D",e("switchStage").onclick=()=>D(n?1:3),e("animalTabs").querySelectorAll("button").forEach((a,o)=>a.setAttribute("aria-pressed",String(l===o))),p=!1,e("counted").hidden=!0,e("legSaved").textContent=e("checkLegs").textContent="";const v=e("legAnswers");v.querySelectorAll("button").forEach(a=>{a.setAttribute("aria-pressed","false"),a.disabled=!1});const A=(a,o)=>`<button data-hilight="${a}">${o}</button>`;e("legPairs").innerHTML=b.slice(0,s).map((a,o)=>A("足"+(o+1),a)).join("")+A("全部足","全看"),e("exploreParts").innerHTML=(n?["躯体","口器区"]:i?["体侧斑","眼点"]:["头部","胸部","腹部","触角",t==="aphid"?"腹管":"翅"]).map(a=>A(a,a)).join(""),document.querySelectorAll("[data-hilight]").forEach(a=>a.onclick=()=>{const o=a.dataset.hilight;m(o.startsWith("足")||["全部足","胸部","腹部"].includes(o)),u.highlight(o);const h=e("specimenLegs");h.getBoundingClientRect().top<0&&h.scrollIntoView({block:"nearest"})}),e("legName").textContent=$[l],e("legFact").textContent=R,e("backToLeaf").href="#health-"+r;const Z=i?_("Trombidiformes").url:K;e("legRefs").innerHTML="<p>"+T(Z,"北卡罗来纳州立大学 · "+(i?"蛛形纲":"昆虫的足"))+"</p><p>"+T(i?U:x[r][0],"加州大学 · "+x[r][2])+"</p>",t==="fly"&&(e("legRefs").innerHTML+="<p>"+T(E.url,"北卡罗来纳州立大学 · 半翅目发育")+"</p>"),u.load(t),u.highlight(""),m(!1);function z(a){v.querySelectorAll("button").forEach((o,h)=>o.setAttribute("aria-pressed",String(a===h))),p=a+2===s,e("checkLegs").textContent=p?"数对了！点下面的按钮，逐对核对。":"再看看腹面。只数一侧的足，有几条就有几对。",p&&(d.add(t),i&&(e("pairScore").textContent="B · "+(d.has("mite")?"四对":"待数")+"　D · "+(d.has("larva")?"三对":"待数"),e("pairQuiz").hidden=!(d.has("mite")&&d.has("larva")),e("pairQuiz").hidden||H()),e("counted").hidden=!1,v.querySelectorAll("button").forEach(o=>o.disabled=!0),m(!0),u.highlight("全部足"))}L(v,"answer",z),d.has(t)&&z(s-2),e("legEvidence").onclick=()=>{p&&(J(f,"模型观察 · "+(S?P:R)+(k?" 资料说明 · "+E.description:"")+" 依据为北卡罗来纳州立大学 ENT 425 和加州大学 "+x[r][2]+"。"),e("legSaved").textContent=e("saved").textContent,e("journal").open=!0)}}function D(t){l=t,M();const n=e("specimenLegs");n.getBoundingClientRect().top<0&&n.scrollIntoView({block:"nearest"})}return L(e("animalTabs"),"animal",D),e("topLegs").onclick=()=>m(!1),e("bellyLegs").onclick=()=>m(!0),e("legsZoom").oninput=t=>u.magnify(+t.target.value),G(f),M(),()=>{u.dispose(),g.forEach(t=>t.dispose())}}export{re as legs};
