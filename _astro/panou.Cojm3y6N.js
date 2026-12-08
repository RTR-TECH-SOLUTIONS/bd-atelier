var e=`lucrari`;function t(){return new Promise((t,n)=>{let r=indexedDB.open(`bd-panou-demo`,1);r.onupgradeneeded=()=>r.result.createObjectStore(e,{keyPath:`id`}),r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)})}async function n(n,r){let i=await t();return new Promise((t,a)=>{let o=r(i.transaction(e,n).objectStore(e));o.onsuccess=()=>t(o.result),o.onerror=()=>a(o.error)})}async function r(){if(!(`indexedDB`in window))return[];try{return(await n(`readonly`,e=>e.getAll())).sort((e,t)=>t.creat-e.creat)}catch{return[]}}function i(e){let t={...e,id:crypto.randomUUID(),creat:Date.now()};return n(`readwrite`,e=>e.put(t))}function a(e){return n(`readwrite`,t=>t.delete(e))}var o=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function s(e,t,n){let r=o(e.titlu),i=o(e.descriere),a=e.tip===`video`?`<video src="${t}#t=0.1" muted playsinline preload="metadata" class="size-full object-cover"></video>
         <span class="absolute inset-0 grid place-items-center"><span class="grid size-14 place-items-center rounded-full bg-white/90 text-blue-600 shadow-lg"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3l14 9-14 9z"/></svg></span></span>`:`<img src="${t}" alt="${r}" class="size-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />`;return`
    <article class="card-lucrare">
      <button type="button" class="group relative block aspect-4/3 overflow-hidden bg-slate-100 text-left"
        data-lightbox="${t}" data-tip="${e.tip}" data-titlu="${r}" data-desc="${i}" data-alt="${r}"
        aria-label="Mărește: ${r}">
        ${a}
        <span class="absolute top-4 left-4 rounded-lg bg-cyan-500 px-2.5 py-1 text-xs font-bold text-white shadow">Adăugat din panou</span>
      </button>
      <div class="flex flex-1 flex-col p-6">
        <h3 class="text-xl font-bold text-slate-900">${r}</h3>
        ${i?`<p class="mt-2 text-[0.95rem] text-slate-600">${i}</p>`:``}
        <div class="mt-auto flex items-center justify-between gap-3 pt-5">
          <p class="font-semibold text-slate-900">${e.pret?o(e.pret):`<span class="text-slate-500 font-medium">Preț la cerere</span>`}</p>
          <a href="${n}" target="_blank" rel="noopener" aria-label="Comandă pe WhatsApp: ${r}" class="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-700">Comandă <span aria-hidden="true">›</span></a>
        </div>
      </div>
    </article>`}export{r as i,s as n,a as r,i as t};