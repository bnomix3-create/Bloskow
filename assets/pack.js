/* Página del pack: contenido bilingüe, se integra con setLang() de main.js */
(function(){
  var AREAS = [
    ["Copywriting y contenido","Textos que venden, emails, guiones y storytelling.","Copywriting & content","Persuasive copy, emails, scripts and storytelling."],
    ["Marketing y ventas","Embudos, captación de clientes y guiones para cerrar.","Marketing & sales","Funnels, finding customers and closing scripts."],
    ["Redes sociales","Ideas, calendarios de publicación, interacción y marca.","Social media","Ideas, posting calendars, engagement and branding."],
    ["Inglés","Vocabulario, conversación, phrasal verbs e inglés para el trabajo.","English","Vocabulary, conversation, phrasal verbs and business English."],
    ["Creación de contenido","YouTube, guiones, títulos y formas de monetizar.","Content creation","YouTube, scripts, titles and ways to monetize."],
    ["Finanzas personales","Presupuesto, deudas, ahorro e inversión.","Personal finance","Budgeting, debt, saving and investing."],
    ["Astrología","Carta natal, compatibilidad y horóscopo a tu medida.","Astrology","Birth chart, compatibility and a personalized horoscope."],
    ["YouTube sin rostro","Elegir nicho, producir con IA y armar una marca anónima.","Faceless YouTube","Pick a niche, produce with AI and build an anonymous brand."],
    ["Crecimiento personal","Autosabotaje, excusas, mentalidad y plan de acción.","Personal growth","Self-sabotage, excuses, mindset and an action plan."],
    ["Bajar de peso","Alimentación, hábitos y planes a medida.","Weight loss","Nutrition, habits and tailored plans."],
    ["Conseguir empleo","CV, carta de presentación, LinkedIn y entrevistas.","Getting a job","Resume, cover letter, LinkedIn and interviews."],
    ["Productividad","Prioridades, procrastinación, rutinas y forma de trabajar.","Productivity","Priorities, procrastination, routines and workflow."],
    ["Francés","Programa intensivo, conversación y pronunciación.","French","Intensive program, conversation and pronunciation."],
    ["SEO y contenido","Palabras clave, auditoría on-page y redacción de artículos.","SEO & content","Keyword research, on-page audit and article writing."],
    ["Vibe coding","De la idea al brief, corregir errores sin saber programar y ordenar proyectos caóticos.","Vibe coding","From idea to brief, fixing bugs without knowing code and tidying messy projects."],
    ["Creatividad","Ideas, bloqueo creativo, nombres, crítica de obra, voz propia y dirección visual.","Creativity","Ideas, creative block, naming, critiquing work, your own voice and art direction."]
  ];
  var C=[[226,78,147],[162,92,224],[47,99,232]];
  function colorAt(t){
    var a=t<.5?C[0]:C[1], b=t<.5?C[1]:C[2], k=t<.5?t*2:(t-.5)*2;
    var v=a.map(function(x,i){return Math.round(x+(b[i]-x)*k);});
    // aclarar un poco para que se lea sobre fondo oscuro
    v=v.map(function(x){return Math.min(255,Math.round(x+(255-x)*.18));});
    return 'rgb('+v.join(',')+')';
  }
  function lang(){ return (typeof currentLang!=='undefined' && currentLang==='en')?'en':'es'; }
  function renderAreas(){
    var L=lang(), host=document.getElementById('pk-areas'); host.textContent='';
    AREAS.forEach(function(a,i){
      var d=document.createElement('div'); d.className='pk-area';
      var n=document.createElement('div'); n.className='pk-n'; n.textContent=(i<9?'0':'')+(i+1);
      n.style.color=colorAt(i/(AREAS.length-1));
      var h=document.createElement('h3'); h.textContent=L==='es'?a[0]:a[2];
      var p=document.createElement('p'); p.textContent=L==='es'?a[1]:a[3];
      d.appendChild(n); d.appendChild(h); d.appendChild(p); host.appendChild(d);
    });
  }
  function applyLang(){
    var L=lang();
    document.querySelectorAll('[data-en]').forEach(function(el){
      if(!el.hasAttribute('data-es')) el.setAttribute('data-es', el.hasAttribute('data-html')?el.innerHTML:el.textContent);
      var v=el.getAttribute(L==='en'?'data-en':'data-es');
      if(el.hasAttribute('data-html')) el.innerHTML=v; else el.textContent=v;
    });
    renderAreas();
  }
  var orig=window.setLang;
  window.setLang=function(l){ orig(l); applyLang(); };
  window.setLang('es');
})();
