/* Module optionnel : vignettes plus grandes et affichage en grand au clic.
   À charger après tierlist.js (page de vote) ou verdict.js (page de résultats),
   uniquement dans les dossiers qui le veulent. Dans config.js :
     grandesImages: true                       → vignettes plus grandes
     elements: [{ nom, image, grande }]        → "grande" (facultatif) : image haute définition pour le zoom
   Page de vote : un clic sur une image l'affiche en grand, avec des boutons pour la placer dans un tier.
   Page de verdict : un clic sur une image l'affiche en grand. */
(function(){
"use strict";
const C = window.TIERLIST; if(!C) return;
const BIG = Object.fromEntries(C.elements.map(e=>[e.image, e.grande || e.image]));
const NAME = Object.fromEntries(C.elements.map(e=>[e.image, e.nom]));
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

const css = `
body.grandes{--card:150px}
body.grandes .tier{grid-template-columns:170px 1fr;min-height:96px}
body.grandes .tlabel b{font-size:15px}
body.grandes .zone{gap:8px}
body.grandes .card .ph{border-radius:6px}
body.grandes .card{cursor:zoom-in}
body.grandes .aph{width:84px;height:84px;cursor:zoom-in}
@media (max-width:620px){
  body.grandes{--card:96px}
  body.grandes .tier{grid-template-columns:96px 1fr;min-height:72px}
  body.grandes .tlabel b{font-size:11.5px}
  body.grandes .aph{width:60px;height:60px}
}
.zm{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top,0px)) 16px max(16px,env(safe-area-inset-bottom,0px));background:rgba(12,10,16,.86);opacity:0;transition:opacity .15s}
.zm.on{opacity:1}
.zm-box{display:flex;flex-direction:column;align-items:center;gap:12px;max-width:100%;max-height:100%}
.zm-img{display:block;max-width:min(92vw,900px);max-height:calc(100vh - 190px);max-height:calc(100dvh - 190px);width:auto;height:auto;border-radius:10px;box-shadow:0 18px 60px rgba(0,0,0,.5);background:#222}
.zm-cap{color:#fff;font:700 17px var(--font-display,system-ui);text-align:center;margin:0}
.zm-cap small{display:block;font:500 13px var(--font-body,system-ui);opacity:.75;margin-top:3px}
.zm-tiers{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:min(92vw,900px)}
.zm-tiers button{font:600 13px var(--font-body,system-ui);color:#1d1a21;border:2px solid transparent;border-radius:6px;padding:8px 12px;cursor:pointer;min-height:40px}
.zm-tiers button:hover{filter:brightness(1.06);border-color:#fff}
.zm-tiers button[aria-pressed="true"]{border-color:#fff;box-shadow:0 0 0 2px #1d1a21 inset}
.zm-tiers button.zm-pool{background:#3b3644;color:#fff}
.zm-x,.zm-nav{position:fixed;border:0;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:grid;place-items:center;border-radius:999px;font:600 22px/1 system-ui}
.zm-x{top:max(14px,env(safe-area-inset-top,0px));right:14px;width:44px;height:44px}
.zm-nav{top:50%;transform:translateY(-50%);width:48px;height:48px}
.zm-prev{left:12px} .zm-next{right:12px}
.zm-x:hover,.zm-nav:hover{background:rgba(255,255,255,.28)}
@media (max-width:620px){.zm-nav{top:auto;bottom:max(14px,env(safe-area-inset-bottom,0px));transform:none;width:44px;height:44px}.zm-img{max-height:calc(100dvh - 250px)}}
@media (prefers-reduced-motion:reduce){.zm{transition:none}}
`;
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
if(C.grandesImages) document.body.classList.add("grandes");

const API = window.TierListAPI || null;   // présent sur la page de vote
let el = null, list = [], idx = 0, lastFocus = null;

function open(items, start){
  list = items; idx = start; lastFocus = document.activeElement;
  if(!el){
    el = document.createElement("div");
    el.className = "zm"; el.setAttribute("role","dialog"); el.setAttribute("aria-modal","true");
    el.innerHTML = `<button class="zm-x" type="button" aria-label="Fermer">✕</button>
      <button class="zm-nav zm-prev" type="button" aria-label="Image précédente">‹</button>
      <button class="zm-nav zm-next" type="button" aria-label="Image suivante">›</button>
      <div class="zm-box"><img class="zm-img" alt=""><p class="zm-cap"></p><div class="zm-tiers"></div></div>`;
    el.addEventListener("click",e=>{
      if(e.target===el || e.target.closest(".zm-x")) return close();
      if(e.target.closest(".zm-prev")) return step(-1);
      if(e.target.closest(".zm-next")) return step(1);
      const b = e.target.closest("[data-tier]"); if(b) place(b.dataset.tier);
    });
    document.body.appendChild(el);
  }
  el.hidden = false; requestAnimationFrame(()=>el.classList.add("on"));
  document.addEventListener("keydown", onKey, true);
  show();
  el.querySelector(".zm-x").focus();
}
function close(){
  if(!el || el.hidden) return;
  el.classList.remove("on"); el.hidden = true;
  document.removeEventListener("keydown", onKey, true);
  if(lastFocus && document.contains(lastFocus)) lastFocus.focus();
}
function step(d){ if(list.length>1){ idx = (idx + d + list.length) % list.length; show(); } }
function show(){
  const it = list[idx];
  const img = el.querySelector(".zm-img");
  img.src = it.big; img.alt = it.name || "";
  const multi = list.length > 1;
  el.querySelectorAll(".zm-nav").forEach(b=>b.hidden = !multi);
  const pos = multi ? `<small>${idx+1} / ${list.length}${API?" · touches 1 à "+API.tiers.length+" pour classer":""}</small>` : "";
  el.querySelector(".zm-cap").innerHTML = esc(it.name || "") + pos;
  const box = el.querySelector(".zm-tiers");
  if(API && it.id){
    const cur = API.tierOf(it.id);
    box.innerHTML = API.tiers.map((t,k)=>`<button type="button" data-tier="${esc(t.id)}" style="background:${esc(t.color)}" aria-pressed="${cur===t.id}">${k+1}. ${esc(t.label)}</button>`).join("")
      + `<button type="button" class="zm-pool" data-tier="pool" aria-pressed="${cur==="pool"}">Remettre à classer</button>`;
    box.hidden = false;
  } else { box.innerHTML = ""; box.hidden = true; }
  // précharge les voisines
  [1,-1].forEach(d=>{ const n = list[(idx+d+list.length)%list.length]; if(n){ const p = new Image(); p.src = n.big; } });
}
function place(tier){
  const it = list[idx]; if(!API || !it.id) return;
  API.move(it.id, tier);
  // passe à la prochaine image encore à classer, sinon ferme
  const items = cardItems();
  const nextPool = items.findIndex((x,k)=> API.tierOf(x.id)==="pool" && x.id!==it.id);
  if(tier!=="pool" && nextPool>-1){ list = items; idx = nextPool; show(); }
  else { list = items; idx = Math.max(0, items.findIndex(x=>x.id===it.id)); show(); if(tier!=="pool") close(); }
}
function onKey(e){
  if(!el || el.hidden) return;
  if(e.key==="Escape"){ e.preventDefault(); e.stopPropagation(); return close(); }
  if(e.key==="ArrowRight"){ e.preventDefault(); return step(1); }
  if(e.key==="ArrowLeft"){ e.preventDefault(); return step(-1); }
  if(API && list[idx] && list[idx].id){
    const n = "123456789".indexOf(e.key);
    if(n>-1 && API.tiers[n]){ e.preventDefault(); e.stopPropagation(); return place(API.tiers[n].id); }
    if(e.key==="0"){ e.preventDefault(); e.stopPropagation(); return place("pool"); }
  }
  if(e.key==="Tab"){ // garde le focus dans la fenêtre
    const f = [...el.querySelectorAll("button:not([hidden])")].filter(b=>b.offsetParent!==null);
    if(!f.length) return;
    const i = f.indexOf(document.activeElement);
    if(e.shiftKey && i<=0){ e.preventDefault(); f[f.length-1].focus(); }
    else if(!e.shiftKey && i===f.length-1){ e.preventDefault(); f[0].focus(); }
  }
}

// ---------- page de vote : les cartes, dans l'ordre affiché (tiers puis bac)
function cardItems(){
  return [...document.querySelectorAll("#board .card, #pool .card")].map(c=>{
    const i = +c.dataset.id.slice(1);
    return { id:c.dataset.id, big: BIG[API.images[i]] || API.images[i], name: API.names[i] };
  });
}
if(API){
  document.addEventListener("click",e=>{
    const card = e.target.closest(".card"); if(!card || e.target.closest(".zm")) return;
    e.stopPropagation(); e.preventDefault();
    const items = cardItems();
    open(items, Math.max(0, items.findIndex(x=>x.id===card.dataset.id)));
  }, true);
  document.addEventListener("keydown",e=>{
    const card = e.target.closest && e.target.closest(".card");
    if(!card || (el && !el.hidden) || (e.key!=="Enter" && e.key!==" ")) return;
    e.preventDefault(); e.stopPropagation();
    const items = cardItems();
    open(items, Math.max(0, items.findIndex(x=>x.id===card.dataset.id)));
  }, true);
}

// ---------- page de verdict : les images du classement
else {
  document.addEventListener("click",e=>{
    const img = e.target.closest("img.aph"); if(!img) return;
    e.preventDefault(); e.stopPropagation();
    const imgs = [...document.querySelectorAll("img.aph")];
    const items = imgs.map(i=>{ const src = i.getAttribute("src"); return { big: BIG[src] || src, name: NAME[src] || "" }; });
    open(items, imgs.indexOf(img));
  }, true);
}
})();
