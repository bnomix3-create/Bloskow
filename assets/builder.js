/* Armador de prompts para Nano Banana — bilingüe, se integra con setLang() de main.js */
(function(){
  var UI = {
    es: {
      title:"Armá tu prompt", tag:"Nano Banana · Gemini · ChatGPT y más",
      intro:"Escribí quién o qué aparece en la imagen y sumale cuatro decisiones: encuadre, luz, atmósfera y acabado. El prompt se arma solo abajo y lo podés usar en Nano Banana, Gemini, ChatGPT o el generador de imágenes que prefieras.",
      subject:"Sujeto", hint:"Concreto y con un detalle propio. \"Un auto\" sirve menos que \"una camioneta oxidada de los años 70 con una tabla de surf en el techo\".",
      ph:"Ej: un astronauta regando plantas en un invernadero", ex:"Probá un ejemplo:",
      yours:"Tu prompt", of:" de 4 bloques", copy:"Copiar", copied:"¡Copiado!", reset:"Reiniciar",
      empty:"Armá algo", manual:"Copiá a mano", subj:"[sujeto]",
      whyT:"Por qué este orden", whyP:"Va de lo que la imagen es hacia cómo se la ve.",
      why:[["Sujeto","Qué aparece. Es el ancla de todo lo demás."],
           ["Encuadre","Desde dónde se mira. Define la distancia con quien mira."],
           ["Luz","De dónde viene y cómo se siente. Es lo que más cambia el clima."],
           ["Atmósfera","Lo que hay entre la cámara y el sujeto. Da profundidad."],
           ["Acabado","Lente, textura y formato. Es el ajuste final."]],
      tipsT:"Errores que se repiten",
      tips:[["Pedir \"buena luz\" o \"linda foto\".","El modelo no sabe qué querés decir. Nombrá la dirección y el carácter de la luz."],
            ["Sumar dos luces que compiten.","Hora dorada y neón en la misma escena se pisan. Elegí una que mande."],
            ["Cargar la atmósfera.","Con una sola capa (niebla, polvo o lluvia) alcanza."],
            ["Arrancar por el estilo.","Si el sujeto y el encuadre no están claros, el estilo no los arregla."],
            ["Cambiar todo junto al iterar.","Movés un bloque por vez y así sabés qué hizo cada cosa."]]
    },
    en: {
      title:"Build your prompt", tag:"Nano Banana · Gemini · ChatGPT & more",
      intro:"Write who or what is in the image, then add four decisions: framing, light, atmosphere and finish. Your prompt builds itself below and works in Nano Banana, Gemini, ChatGPT or any image generator you like.",
      subject:"Subject", hint:"Specific, with one detail of its own. \"A car\" works less well than \"a rusty 1970s pickup with a surfboard on the roof\".",
      ph:"E.g. an astronaut watering plants in a greenhouse", ex:"Try an example:",
      yours:"Your prompt", of:" of 4 blocks", copy:"Copy", copied:"Copied!", reset:"Reset",
      empty:"Build something", manual:"Copy manually", subj:"[subject]",
      whyT:"Why this order", whyP:"It goes from what the image is to how it looks.",
      why:[["Subject","What appears. It anchors everything else."],
           ["Framing","Where you look from. Sets the distance with the viewer."],
           ["Light","Where it comes from and how it feels. It changes the mood the most."],
           ["Atmosphere","What sits between camera and subject. Adds depth."],
           ["Finish","Lens, texture and format. The final tweak."]],
      tipsT:"Common mistakes",
      tips:[["Asking for \"good light\" or \"a nice photo\".","The model can't tell what you mean. Name the direction and character of the light."],
            ["Stacking two competing lights.","Golden hour and neon in the same scene fight each other. Pick one to lead."],
            ["Overloading the atmosphere.","One layer (fog, dust or rain) is enough."],
            ["Starting with the style.","If the subject and framing aren't clear, style won't fix them."],
            ["Changing everything at once when iterating.","Move one block at a time so you know what each did."]]
    }
  };

  var DATA = [
    { id:"encuadre", es:"Encuadre", en:"Framing",
      side:{es:"El plano marca la distancia y el ángulo marca quién manda en la escena.", en:"Shot size sets the distance; angle sets who holds power in the scene."},
      rule:{es:"Decidí primero la distancia y después el ángulo.", en:"Decide distance first, then angle."},
      opts:[
        {n:{es:"Primer plano",en:"Close-up"}, d:{es:"Emoción y detalle. Se ve la textura.",en:"Emotion and detail. Texture shows."}, t:"close-up, shallow depth of field"},
        {n:{es:"Plano medio",en:"Medium shot"}, d:{es:"Retrato equilibrado, de la cintura para arriba.",en:"Balanced portrait, waist up."}, t:"medium shot, eye level"},
        {n:{es:"Plano general",en:"Wide shot"}, d:{es:"Escala y contexto. El sujeto queda chico.",en:"Scale and context. Subject stays small."}, t:"wide establishing shot"},
        {n:{es:"Contrapicado",en:"Low angle"}, d:{es:"Se mira desde abajo. Da poder e imponencia.",en:"Looking up. Adds power and presence."}, t:"low angle shot, looking up at the subject"},
        {n:{es:"Cenital",en:"Top-down"}, d:{es:"Desde arriba, como un mapa. Muestra orden.",en:"From above, like a map. Shows order."}, t:"top-down view, overhead shot"},
        {n:{es:"Sobre el hombro",en:"Over the shoulder"}, d:{es:"Clima de película. Mete a quien mira en la escena.",en:"Film feel. Puts the viewer in the scene."}, t:"over-the-shoulder shot"}
      ]},
    { id:"luz", es:"Luz", en:"Light",
      side:{es:"Es lo que más cambia el tono. Hay que nombrar de dónde viene y cómo es.",en:"It changes the mood the most. Name where it comes from and what it's like."},
      rule:{es:"Una sola fuente manda. Evitá escribir \"buena luz\".",en:"One source leads. Avoid writing \"good light\"."},
      opts:[
        {n:{es:"Hora dorada",en:"Golden hour"}, d:{es:"Cálida, baja, de sombras largas y suaves.",en:"Warm, low, with long soft shadows."}, t:"golden hour, warm low sun"},
        {n:{es:"Contraluz",en:"Backlight"}, d:{es:"Siluetas y un borde brillante alrededor.",en:"Silhouettes and a bright glowing edge."}, t:"backlit, rim light, glowing edges"},
        {n:{es:"Ventana lateral",en:"Side window"}, d:{es:"Suave y de costado. Retrato íntimo.",en:"Soft, from the side. Intimate portrait."}, t:"soft window light from the side"},
        {n:{es:"Claroscuro",en:"Chiaroscuro"}, d:{es:"Una luz, fondo oscuro. Mucha tensión.",en:"One light, dark background. High tension."}, t:"chiaroscuro, single light source, deep shadows"},
        {n:{es:"Neón de noche",en:"Night neon"}, d:{es:"Color fuerte y reflejos. Clima urbano.",en:"Strong color and reflections. Urban mood."}, t:"neon lighting, night, wet street reflections"},
        {n:{es:"Sol duro de mediodía",en:"Hard midday sun"}, d:{es:"Sombras marcadas y contraste alto.",en:"Sharp shadows and high contrast."}, t:"harsh midday sun, hard shadows"}
      ]},
    { id:"atmosfera", es:"Atmósfera", en:"Atmosphere",
      side:{es:"El aire entre la cámara y el sujeto. Casi nadie lo pide y es lo que da profundidad.",en:"The air between camera and subject. Almost nobody asks for it, and it adds depth."},
      rule:{es:"Una capa alcanza. Más de eso ensucia la imagen.",en:"One layer is enough. More muddies the image."},
      opts:[
        {n:{es:"Niebla volumétrica",en:"Volumetric fog"}, d:{es:"Profundidad y misterio. Se ven capas.",en:"Depth and mystery. Layers show."}, t:"volumetric fog, atmospheric haze"},
        {n:{es:"Polvo en suspensión",en:"Floating dust"}, d:{es:"Deja ver los rayos de luz. Se siente cálido.",en:"Reveals light rays. Feels warm."}, t:"floating dust particles, visible light rays"},
        {n:{es:"Lluvia",en:"Rain"}, d:{es:"Superficies mojadas y reflejos. Melancolía.",en:"Wet surfaces and reflections. Melancholy."}, t:"rain, wet reflective surfaces"},
        {n:{es:"Humo",en:"Smoke"}, d:{es:"Movimiento y drama. Llena espacios vacíos.",en:"Movement and drama. Fills empty space."}, t:"drifting smoke, soft mist"},
        {n:{es:"Bokeh en primer plano",en:"Foreground bokeh"}, d:{es:"Luces desenfocadas delante del sujeto.",en:"Out-of-focus lights in front of the subject."}, t:"out-of-focus bokeh lights in the foreground"},
        {n:{es:"Aire limpio",en:"Clear air"}, d:{es:"Nítido y sin nada en el medio. Se lee todo.",en:"Crisp, nothing in between. Everything reads."}, t:"clear crisp air, high visibility"}
      ]},
    { id:"acabado", es:"Acabado", en:"Finish",
      side:{es:"Cómo se ve la imagen terminada: lente, textura y formato.",en:"How the finished image looks: lens, texture and format."},
      rule:{es:"Va al final. Ajusta lo que ya está armado.",en:"Goes last. Fine-tunes what's already built."},
      opts:[
        {n:{es:"Foto realista",en:"Realistic photo"}, d:{es:"Piel y materiales con textura natural.",en:"Skin and materials with natural texture."}, t:"photorealistic, natural skin texture"},
        {n:{es:"Lente 35 mm",en:"35 mm lens"}, d:{es:"Mirada cercana, con algo de contexto.",en:"Close look with some context."}, t:"shot on a 35mm lens"},
        {n:{es:"Lente 85 mm",en:"85 mm lens"}, d:{es:"Retrato con el fondo comprimido y suave.",en:"Portrait with a soft, compressed background."}, t:"85mm portrait lens, compressed background"},
        {n:{es:"Película con grano",en:"Film grain"}, d:{es:"Colores apagados y grano de rollo.",en:"Muted colors and film-roll grain."}, t:"35mm film grain, muted colors"},
        {n:{es:"Fotograma de cine",en:"Cinematic still"}, d:{es:"Formato ancho, como un cuadro de película.",en:"Wide format, like a movie frame."}, t:"cinematic still, 2.39:1 aspect ratio"}
      ]}
  ];

  var PRESETS = [
    {label:{es:"Retrato de noche",en:"Night portrait"}, subject:{es:"una DJ con auriculares en una terraza",en:"a DJ wearing headphones on a rooftop"}, sel:{encuadre:0,luz:4,atmosfera:4,acabado:2}},
    {label:{es:"Paisaje",en:"Landscape"}, subject:{es:"un faro blanco sobre un acantilado de la costa patagónica",en:"a white lighthouse on a cliff on the Patagonian coast"}, sel:{encuadre:2,luz:0,atmosfera:1,acabado:4}},
    {label:{es:"Producto",en:"Product"}, subject:{es:"un frasco de perfume sobre una mesa de mármol",en:"a perfume bottle on a marble table"}, sel:{encuadre:0,luz:2,atmosfera:5,acabado:1}}
  ];

  var root = document.getElementById('builder-root');
  if(!root) return;
  var state = {sel:{}, subject:""};
  var lang = function(){ return (typeof currentLang !== 'undefined' && currentLang === 'en') ? 'en' : 'es'; };
  function el(tag, cls, txt){ var e=document.createElement(tag); if(cls) e.className=cls; if(txt!==undefined) e.textContent=txt; return e; }

  function render(){
    var L = lang(), T = UI[L];
    root.textContent = '';
    var head = el('div','section-head');
    head.appendChild(el('h2','section-title',T.title));
    head.appendChild(el('span','section-tag',T.tag));
    root.appendChild(head);
    root.appendChild(el('p','pb-intro',T.intro));

    var sb = el('div','pb-subject');
    var lab = el('label',null,T.subject); lab.setAttribute('for','pb-subject');
    sb.appendChild(lab); sb.appendChild(el('p','pb-hint',T.hint));
    var ta = el('textarea'); ta.id='pb-subject'; ta.rows=2; ta.placeholder=T.ph; ta.value=state.subject;
    ta.addEventListener('input', function(){ state.subject = ta.value; refresh(); });
    sb.appendChild(ta);
    root.appendChild(sb);

    var pr = el('div','pb-presets'); pr.appendChild(el('span',null,T.ex));
    PRESETS.forEach(function(x){
      var b = el('button',null,x.label[L]); b.type='button';
      b.addEventListener('click', function(){
        state.subject = x.subject[L]; state.sel = {};
        Object.keys(x.sel).forEach(function(k){ state.sel[k]=x.sel[k]; });
        render();
      });
      pr.appendChild(b);
    });
    root.appendChild(pr);

    var host = el('div'); host.id='pb-pillars';
    DATA.forEach(function(p, pi){
      var sec = el('div','pb-pillar');
      var side = el('div','pb-side');
      side.appendChild(el('div','pb-num','0'+(pi+1)));
      side.appendChild(el('h3',null,p[L]));
      side.appendChild(el('p',null,p.side[L]));
      side.appendChild(el('div','pb-rule',p.rule[L]));
      var opts = el('div','pb-opts');
      p.opts.forEach(function(o,i){
        var b = el('button','pb-opt'); b.type='button';
        b.setAttribute('aria-pressed', String(state.sel[p.id]===i));
        b.dataset.p=p.id; b.dataset.i=i;
        b.appendChild(el('span','n',o.n[L])); b.appendChild(el('span','d',o.d[L])); b.appendChild(el('code','t',o.t));
        b.addEventListener('click', function(){
          if(state.sel[p.id]===i) delete state.sel[p.id]; else state.sel[p.id]=i;
          refresh();
        });
        opts.appendChild(b);
      });
      sec.appendChild(side); sec.appendChild(opts); host.appendChild(sec);
    });
    root.appendChild(host);

    var out = el('div','pb-out');
    var lbl = el('div','pb-lbl',T.yours); var cnt = el('small'); cnt.id='pb-count'; lbl.appendChild(cnt);
    out.appendChild(lbl);
    var o = el('div'); o.id='pb-out'; out.appendChild(o);
    var btns = el('div','pb-btns');
    var rs = el('button','pb-btn',T.reset); rs.type='button'; rs.id='pb-reset';
    var cp = el('button','pb-btn',T.copy); cp.type='button'; cp.id='pb-copy';
    rs.addEventListener('click', function(){ state.subject=''; state.sel={}; render(); });
    cp.addEventListener('click', doCopy);
    btns.appendChild(rs); btns.appendChild(cp); out.appendChild(btns);
    var st = el('div','pb-sr'); st.id='pb-status'; st.setAttribute('role','status'); out.appendChild(st);
    root.appendChild(out);

    var ex = el('div','pb-explain');
    var exSide = el('div','pb-side');
    exSide.appendChild(el('h3',null,T.whyT)); exSide.appendChild(el('p',null,T.whyP));
    var exMain = el('div');
    var ol = el('ol','pb-why');
    T.why.forEach(function(w){
      var li = el('li'); var d = el('div');
      d.appendChild(el('b',null,w[0])); d.appendChild(el('span',null,w[1]));
      li.appendChild(d); ol.appendChild(li);
    });
    exMain.appendChild(ol);
    exMain.appendChild(el('h4',null,T.tipsT));
    var ul = el('ul');
    T.tips.forEach(function(t){ var li=el('li'); li.appendChild(el('strong',null,t[0]+' ')); li.appendChild(document.createTextNode(t[1])); ul.appendChild(li); });
    exMain.appendChild(ul);
    ex.appendChild(exSide); ex.appendChild(exMain);
    root.appendChild(ex);
    refresh();
  }

  function plain(){
    var parts=[]; var s=state.subject.trim(); if(s) parts.push(s);
    DATA.forEach(function(p){ var i=state.sel[p.id]; if(i!==undefined) parts.push(p.opts[i].t); });
    return parts.join(', ');
  }

  function refresh(){
    var L=lang(), T=UI[L];
    document.querySelectorAll('.pb-opt').forEach(function(b){
      b.setAttribute('aria-pressed', String(state.sel[b.dataset.p]===Number(b.dataset.i)));
    });
    var out=document.getElementById('pb-out'); out.textContent='';
    var chosen=0, items=[], s=state.subject.trim();
    items.push({t:s||T.subj, g:!s});
    DATA.forEach(function(p){
      var i=state.sel[p.id];
      if(i!==undefined){ chosen++; items.push({t:p.opts[i].t,g:false}); }
      else items.push({t:'['+p[L].toLowerCase()+']', g:true});
    });
    items.forEach(function(it,k){
      var sp=el('span', it.g?'ghost':null, it.t+(k<items.length-1?', ':''));
      out.appendChild(sp);
    });
    document.getElementById('pb-count').textContent = chosen+T.of;
  }

  function fallbackCopy(txt){
    var ta=document.createElement('textarea'); ta.value=txt; ta.setAttribute('readonly','');
    ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select();
    var ok=false; try{ ok=document.execCommand('copy'); }catch(e){}
    document.body.removeChild(ta); return ok;
  }
  function flash(label, ok){
    var b=document.getElementById('pb-copy'); var T=UI[lang()];
    b.textContent=label; b.classList.toggle('copied', !!ok);
    document.getElementById('pb-status').textContent=label;
    setTimeout(function(){ b.textContent=T.copy; b.classList.remove('copied'); },1600);
  }
  function doCopy(){
    var T=UI[lang()], txt=plain();
    if(!txt){ flash(T.empty,false); return; }
    var done=function(ok){ flash(ok?T.copied:T.manual, ok); };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(function(){done(true);}, function(){done(fallbackCopy(txt));});
    } else done(fallbackCopy(txt));
  }

  // Re-render al cambiar de idioma (envuelve setLang de main.js)
  var origSetLang = window.setLang;
  window.setLang = function(l){ origSetLang(l); render(); };
  render();
})();
