// Os estilos originais permanecem vinculados a cada carta em app.js.
// Inclusões incrementais: estilos definidos no próprio cadastro.
(function(){
 function apply(){
  if(typeof players==='undefined'||!Array.isArray(players)||players.length<366){setTimeout(apply,100);return;}
  const card=players.find(p=>p.id===365 && p.nome==='JHON ARIAS');
  if(card){card.ofensivo='JOGADOR DE INFILTRAÇÃO';card.defensivo='DEFENSOR PARTICIPATIVO';}
  if(typeof renderFeatured==='function')renderFeatured();
  if(typeof renderCollection==='function')renderCollection();
  if(typeof renderSquad==='function')renderSquad();
 }
 setTimeout(apply,0);
})();
