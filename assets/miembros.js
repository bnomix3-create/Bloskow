(function(){
  var D=window.PACK, cat=-1, q='';
  var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');};
  var chips=document.getElementById('mb-chips'), grid=document.getElementById('mb-grid'), count=document.getElementById('mb-count');
  function mk(t,c,x){var e=document.createElement(t); if(c)e.className=c; if(x!==undefined)e.textContent=x; return e;}
  function copy(btn,txt){
    var ok=function(){btn.textContent='¡Copiado!';btn.classList.add('copied');setTimeout(function(){btn.textContent='Copiar prompt';btn.classList.remove('copied');},1600);};
    var fb=function(){var t=document.createElement('textarea');t.value=txt;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(t);ok();};
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok,fb); else fb();
  }
  function drawChips(){
    chips.textContent='';
    [['Todos',-1]].concat(D.cats.map(function(c,i){return [c,i];})).forEach(function(x){
      var b=mk('button','mb-chip',x[0]); b.type='button'; b.setAttribute('aria-pressed',String(cat===x[1]));
      b.addEventListener('click',function(){cat=x[1];drawChips();draw();}); chips.appendChild(b);
    });
  }
  function draw(){
    grid.textContent=''; var n=0, nq=norm(q.trim());
    D.items.forEach(function(it){
      if(cat!==-1&&it[0]!==cat) return;
      if(nq&&norm(it[1]+' '+it[2]+' '+D.cats[it[0]]).indexOf(nq)===-1) return;
      n++;
      var card=mk('div','promptcard'), body=mk('div','promptcard-body');
      body.appendChild(mk('div','mb-cat',D.cats[it[0]]));
      body.appendChild(mk('h3',null,it[1]));
      body.appendChild(mk('div','prompt-text mb-text',it[2]));
      var b=mk('button','copy-btn','Copiar prompt'); b.type='button'; b.addEventListener('click',function(){copy(b,it[2]);});
      body.appendChild(b); card.appendChild(body); grid.appendChild(card);
    });
    count.textContent=n+(n===1?' prompt':' prompts');
    if(!n) grid.appendChild(mk('p','mb-empty','No encontramos prompts con esa búsqueda.'));
  }
  document.getElementById('mb-q').addEventListener('input',function(e){q=e.target.value;draw();});
  drawChips(); draw();
  if(window.setLang) window.setLang('es');
})();
