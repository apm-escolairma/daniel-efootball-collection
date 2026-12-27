(function(){
function setup(){
 const offensive=document.getElementById('filter-offensive'), defensive=document.getElementById('filter-defensive');
 if(!offensive||!defensive||typeof players==='undefined'||!players.length||typeof renderCollection!=='function'){setTimeout(setup,100);return;}
 function fill(el,field,label){
  const selected=el.value, values=[...new Set(players.map(p=>p[field]).filter(v=>String(v||'').trim()))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
  el.replaceChildren(new Option(label,'')); values.forEach(v=>el.add(new Option(v,v))); if(values.includes(selected))el.value=selected;
 }
 fill(offensive,'ofensivo','Todos os estilos ofensivos'); fill(defensive,'defensivo','Todos os estilos defensivos');
 window.renderCollection=function(){
  const q=norm(document.getElementById('search').value.trim()), type=document.getElementById('filter-type').value,
   pos=document.getElementById('filter-position').value, league=document.getElementById('filter-league').value,
   team=document.getElementById('filter-team').value, country=document.getElementById('filter-country').value,
   off=offensive.value, def=defensive.value, onlyFav=document.getElementById('only-favorites').checked,
   onlyOwned=document.getElementById('only-owned').checked, sort=document.getElementById('sort-order').value;
  const list=players.filter(p=>(!q||[p.nome,p.time,p.pais,p.liga,p.tipo,p.posicao].some(v=>norm(v).includes(q)))&&
   (!type||p.tipo===type)&&(!pos||p.posicao===pos)&&(!league||p.liga===league)&&(!team||p.time===team)&&(!country||p.pais===country)&&
   (!off||p.ofensivo===off)&&(!def||p.defensivo===def)&&(!onlyFav||state.favorites.includes(key(p)))&&(!onlyOwned||state.owned.includes(key(p))));
  const cmp=(x,y)=>String(x||'').localeCompare(String(y||''),'pt-BR',{sensitivity:'base'});
  list.sort((x,y)=>sort==='name-desc'?cmp(y.nome,x.nome):sort==='rarity'?rarityRank(y.tipo)-rarityRank(x.tipo)||cmp(x.nome,y.nome):sort==='team'?cmp(x.time,y.time)||cmp(x.nome,y.nome):sort==='country'?cmp(x.pais,y.pais)||cmp(x.nome,y.nome):sort==='position'?cmp(x.posicao,y.posicao)||cmp(x.nome,y.nome):cmp(x.nome,y.nome));
  document.getElementById('player-grid').innerHTML=list.map(p=>card(p)).join('');
  document.getElementById('results-label').textContent=list.length+' de '+players.length+' '+(list.length===1?'carta encontrada':'cartas encontradas');
  document.getElementById('collection-count').textContent=list.length;
  document.getElementById('empty-state').classList.toggle('hidden',list.length>0);
 };
 offensive.addEventListener('change',renderCollection); defensive.addEventListener('change',renderCollection);
 document.getElementById('reset-filters').addEventListener('click',()=>{offensive.value='';defensive.value='';renderCollection();});
 renderCollection();
}
setup();
})();