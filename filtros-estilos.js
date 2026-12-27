// Filtros de estilo ofensivo e defensivo da coleção.
(function(){
  function setup(){
    if(!Array.isArray(players)||!players.length||typeof renderCollection!=='function'){
      setTimeout(setup,100);return;
    }
    const offensive=document.getElementById('filter-offensive');
    const defensive=document.getElementById('filter-defensive');
    if(!offensive||!defensive)return;
    function options(el,field,label){
      const current=el.value;
      const values=[...new Set(players.map(p=>String(p[field]||'').trim()).filter(Boolean))]
        .sort((a,b)=>a.localeCompare(b,'pt-BR'));
      el.replaceChildren(new Option(label,''));
      values.forEach(v=>el.add(new Option(v,v)));
      el.value=current;
    }
    options(offensive,'ofensivo','Todos os estilos ofensivos');
    options(defensive,'defensivo','Todos os estilos defensivos');
    const original=renderCollection;
    renderCollection=function(){
      original();
      const o=offensive.value,d=defensive.value;
      const visible=players.filter(p=>(!o||p.ofensivo===o)&&(!d||p.defensivo===d));
      const ids=new Set(visible.map(p=>String(key(p))));
      document.querySelectorAll('#player-grid [data-open]').forEach(card=>{
        card.hidden=!ids.has(card.getAttribute('data-open'));
      });
      const count=document.querySelectorAll('#player-grid [data-open]:not([hidden])').length;
      const label=document.getElementById('results-label');
      const total=document.getElementById('collection-count');
      const empty=document.getElementById('empty-state');
      if(label)label.textContent=count+' de '+players.length+' '+(count===1?'carta encontrada':'cartas encontradas');
      if(total)total.textContent=count;
      if(empty)empty.classList.toggle('hidden',count>0);
    };
    ['#filter-type','#filter-position','#filter-league','#filter-team','#filter-country','#only-favorites','#only-owned','#sort-order'].forEach(selector=>{
      const el=document.querySelector(selector);
      if(el)el.addEventListener('change',renderCollection);
    });
    offensive.addEventListener('change',renderCollection);
    defensive.addEventListener('change',renderCollection);
    const reset=document.getElementById('reset-filters');
    if(reset)reset.addEventListener('click',()=>setTimeout(renderCollection,0));
    renderCollection();
  }
  setup();
})();