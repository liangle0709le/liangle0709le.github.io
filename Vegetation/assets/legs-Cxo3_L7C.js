import{d as N,m as Z,n as I,a as V,s as F,u as j,r as w,v as W,h as O,w as A}from"./health-D02Qdm5u.js";import{m as G,p as L,f as J,b as e,a as x,q as K,l as E}from"./index-taYaQ3Id.js";import{l as B}from"./legView-j-1LD3Up.js";import"./referenceDialog-CwK29kH1.js";import"./three.module-DdJfuIKW.js";import"./preload-helper-ExcqyqRp.js";import"./software-ofdeqlpR.js";const f=["aphid","mite","fly","larva"],Q=["无翅蚜虫","叶螨成体","粉虱","叶螨幼体"],v=["第一对","第二对","第三对","第四对"],U={躯体:"留意身体两侧的足。",腹部:"在胸部后面。",头部:"找找触角和眼。",胸部:"三对足都连在这里。",口器区:"在身体前端，不是足。",体侧斑:"有些叶螨的身体两侧可见斑块。",眼点:"注意头端附近的红色小点。",复眼:"位于头部两侧。",触角:"头上有一对，不要算成足。",腹管:"在腹部后方，是辨认许多蚜虫的线索。",翅:"放大看看几片翅是怎样叠在一起的。"};function se($){const b=N("health")||Z("health",{item:0,correct:[]}),d=new Set;let r=Math.max(0,f.indexOf($)),u=!1;G("home",`<div class="lead"><a href="#health">← 病虫害观察</a>　<a href="#ladybird">七星瓢虫 →</a>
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
    <div class="chips" id="animalTabs">${L(["样本 A","样本 B","样本 C","样本 D"],r,"animal")}</div>
    <h2>左右配成一对</h2>
    <p>转到腹面，从身体的前端往后数。</p>
    <div id="legAnswers" class="chips">${L(["两对","三对","四对"],-1,"answer")}</div>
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
        <div class="chips">${L(["能","不能"],-1,"infer")}</div>
        <p id="pairReason" role="status"></p>
       </div>
      </div>
      <div class="actions"><button id="legEvidence" class="primary">记下证据 ＋</button><a id="backToLeaf">回到叶背 →</a></div>
      <span id="legSaved" role="status"></span>
    </div>
    <details class="legSources"><summary>本页参考文献</summary><div id="legRefs"></div></details>
   </div>
  </section>
  <details class="paper" id="journal"><summary>写观察记录</summary>
   ${J("我的猜想","guess",b.guess,"叶片上的小动物都是昆虫吗？",1)}
   ${I()}</details>`,"数一数足");const c=B(e("specimenLegs"),t=>{const n=t.startsWith("足"),i=t==="全部足",l=i?"全部足":n?v[+t.slice(1)-1]+"足":t;e("partLabel").textContent=l||"样本 "+"ABCD"[r],e("whatPart").textContent=i?"所有足已高亮。试着逐对核对。":n?"两侧同一位置的足会一起亮起。":t?l+" · "+U[t]:"点一下模型，找找哪些是足。",document.querySelectorAll("[data-hilight]").forEach(s=>s.setAttribute("aria-pressed",String(t===s.dataset.hilight)))}),h=[];function P(){if(h.length)return;for(const[i,l]of[["youngMite","larva"],["adultMite","mite"]]){const s=B(e(i),()=>{},void 0,!0);h.push(s),s.load(l),s.face(!0)}const t=e("countAlong");function n(i){const l=i===4?"全部足":"足"+(i+1);h[0].highlight(i===3?"":l),h[1].highlight(l),[...t.children].forEach((s,y)=>s.setAttribute("aria-pressed",String(i===y))),e("compareTip").textContent=i===3?"从前往后数，只有成螨能数到第四对。":i===4?"两个模型分别放大，只比较足数。":"从前往后数，两边都能找到"+v[i]+"足。"}[...v,"全看"].forEach((i,l)=>{const s=document.createElement("button");s.textContent=i,s.onclick=()=>n(l),t.append(s)}),n(4)}function g(t){e("legsZoom").value=1,c.face(t)}V(()=>["mite","larva"].includes(f[r])?["spider","mite"]:["legs",f[r],...f[r]==="fly"?["flydev"]:[]]);function T(){const t=f[r],n=t==="larva",i=n||t==="mite",l=i?"mite":t,s=t==="mite"?4:3,y=n?"它属于蛛形纲。":i?"它属于蛛形纲。还可以观察体侧斑和眼点。":t==="aphid"?"它是昆虫。腹部后方的一对小管叫腹管，头上的一对细长结构是触角。":"它是昆虫。成虫的两对白翅常遮住了身体，翻到腹面才能看清足。",M=(n?"以叶螨为例，刚孵出的幼螨":Q[r]+(i?"":"成体"))+"有"+(s===4?"四":"三")+"对足。"+y,q="以叶螨为例，刚孵出的幼螨有三对足，成螨有四对足。它们都属于蛛形纲。只凭三对足不能判定是昆虫。";let C=!1,S=!1;e("flyCompare").hidden=t!=="fly",e("flyReading").hidden=!0,t==="fly"&&K(e("flyQuiz"),"只看粉虱成虫的白翅，能知道它经历过真正的蛹期吗？",["能","不能"],1,"对。白翅是成虫的特征。查资料才能知道它是怎样长大的。","再想想。模型里能看到它小时候的样子吗？",{onAnswer:a=>{S=a===1,e("flyReading").hidden=!S,e("flyReading").textContent="查资料 · "+A.description}}),e("miteCompare").hidden=!i,e("pairQuiz").hidden=!0,e("pairReason").textContent="";const z=e("pairQuiz").querySelectorAll("button");z.forEach(a=>a.setAttribute("aria-pressed","false")),x(e("pairQuiz"),"infer",a=>{C=a===1,z.forEach((o,p)=>o.setAttribute("aria-pressed",String(a===p))),e("pairReason").textContent=C?q:"再看样本 D。它有三对足，属于哪一纲？"}),e("switchStage").textContent=n?"对照样本 B":"对照样本 D",e("switchStage").onclick=()=>R(n?1:3),e("animalTabs").querySelectorAll("button").forEach((a,o)=>a.setAttribute("aria-pressed",String(r===o))),u=!1,e("counted").hidden=!0,e("legSaved").textContent=e("checkLegs").textContent="";const m=e("legAnswers");m.querySelectorAll("button").forEach(a=>{a.setAttribute("aria-pressed","false"),a.disabled=!1});const k=(a,o)=>`<button data-hilight="${a}">${o}</button>`;e("legPairs").innerHTML=v.slice(0,s).map((a,o)=>k("足"+(o+1),a)).join("")+k("全部足","全看"),e("exploreParts").innerHTML=(n?["躯体","口器区"]:i?["体侧斑","眼点"]:["头部","胸部","腹部","触角",t==="aphid"?"腹管":"翅"]).map(a=>k(a,a)).join(""),document.querySelectorAll("[data-hilight]").forEach(a=>a.onclick=()=>{const o=a.dataset.hilight;g(o.startsWith("足")||["全部足","胸部","腹部"].includes(o)),c.highlight(o);const p=e("specimenLegs");p.getBoundingClientRect().top<0&&p.scrollIntoView({block:"nearest"})}),e("legName").textContent=Q[r],e("legFact").textContent=M,e("backToLeaf").href="#health-"+l;const H=i?j("Trombidiformes").url:"https://content.ces.ncsu.edu/extension-gardener-handbook/4-insects";e("legRefs").innerHTML="<p>"+E(H,"北卡罗来纳州立大学 · "+(i?"蛛形纲":"昆虫的足"))+"</p><p>"+E(i?W:w[l][0],"加州大学 · "+w[l][2])+"</p>",t==="fly"&&(e("legRefs").innerHTML+="<p>"+E(A.url,"北卡罗来纳州立大学 · 半翅目发育")+"</p>"),c.load(t),c.highlight(""),g(!1);function D(a){m.querySelectorAll("button").forEach((o,p)=>o.setAttribute("aria-pressed",String(a===p))),u=a+2===s,e("checkLegs").textContent=u?"数对了！点下面的按钮，逐对核对。":"再看看腹面。只数一侧的足，有几条就有几对。",u&&(d.add(t),i&&(e("pairScore").textContent="B · "+(d.has("mite")?"四对":"待数")+"　D · "+(d.has("larva")?"三对":"待数"),e("pairQuiz").hidden=!(d.has("mite")&&d.has("larva")),e("pairQuiz").hidden||P()),e("counted").hidden=!1,m.querySelectorAll("button").forEach(o=>o.disabled=!0),g(!0),c.highlight("全部足"))}x(m,"answer",D),d.has(t)&&D(s-2),e("legEvidence").onclick=()=>{u&&(O(b,"模型观察 · "+(C?q:M)+(S?" 资料说明 · "+A.description:"")+" 依据为北卡罗来纳州立大学 ENT 425 和加州大学 "+w[l][2]+"。"),e("legSaved").textContent=e("saved").textContent,e("journal").open=!0)}}function R(t){r=t,T();const n=e("specimenLegs");n.getBoundingClientRect().top<0&&n.scrollIntoView({block:"nearest"})}return x(e("animalTabs"),"animal",R),e("topLegs").onclick=()=>g(!1),e("bellyLegs").onclick=()=>g(!0),e("legsZoom").oninput=t=>c.magnify(+t.target.value),F(b),T(),()=>{c.dispose(),h.forEach(t=>t.dispose())}}export{se as legs};
