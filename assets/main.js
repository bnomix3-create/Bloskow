function openLightbox(src){
    document.getElementById('lightbox-img').src = src;
    document.getElementById('lightbox').classList.add('active');
  }
  function closeLightbox(e){
    if(e) e.stopPropagation();
    document.getElementById('lightbox').classList.remove('active');
  }
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeLightbox();
  });
  document.querySelectorAll('img.card-img, .product img').forEach(function(img){
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', function(){ openLightbox(img.src); });
  });

  function copyPrompt(btn, id){
    var text = document.getElementById(id).textContent;
    var reset = function(){
      var key = btn.getAttribute('data-i18n');
      btn.textContent = translations[currentLang][key];
      btn.classList.remove('copied');
    };
    var showCopied = function(){
      btn.textContent = (currentLang === 'es') ? '¡Copiado!' : 'Copied!';
      btn.classList.add('copied');
      setTimeout(reset, 1800);
    };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(showCopied).catch(function(){
        fallbackCopy(text); showCopied();
      });
    } else {
      fallbackCopy(text); showCopied();
    }
  }
  function fallbackCopy(text){
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position='fixed'; ta.style.opacity='0';
    document.body.appendChild(ta); ta.select();
    try{ document.execCommand('copy'); }catch(e){}
    document.body.removeChild(ta);
  }

  var translations = {
    en: {
      "nav.about":"About","nav.work":"Work","nav.prompts":"Free Prompts","nav.blog":"Blog","nav.shop":"Shop","nav.contact":"Contact",
      "hero.eyebrow":"Graphic design × artificial intelligence",
      "hero.h1":"Designer expanding his practice <em>into artificial intelligence.</em>",
      "hero.sub":"Personal portfolio: brand identity, graphic design, and generative AI projects. The comedy content lives on TikTok — this is the work behind it.",
      "hero.cta1":"View work","hero.cta2":"Go to shop",
      "about.label":"Welcome to BLOSKOW.AI",
      "about.p1":"A designer who now lives between Photoshop and prompts. I come from years of graphic design and editing — that's where I learned to care about every detail.",
      "about.p2":"A while back I started diving deep into generative AI, and never looked back. BLOSKOW.AI is where those two things meet: my eye for design, plus everything AI lets me build today.",
      "about.p3":"Here you'll see the process behind it all, and soon: premium prompt packs, character systems, full workflows. Thanks for being here from day one. ❤️",
      "work.title":"Work","work.tag":"🎨 Graphic Designer | Creative Editor | AI",
      "track1.label":"Brand identity",
      "proj1.title":"Bloskow Identity","proj1.desc":"Logo and brand application on merchandise, developed in Illustrator.",
      "proj2.title":"Ingrid Wilhelmi","proj2.desc":"Custom lettering naming with crown and fist — urban style for cut vinyl.",
      "proj3.title":"Fitzi Gym","proj3.desc":"Circular isologo for a gym, produced as single-color cut vinyl.",
      "proj4.title":"Facu Tatoo — Flyer","proj4.desc":"Warning/grunge style graphic piece for a tattoo studio.",
      "track2.intro":"↓ Earlier design work — vehicle graphics and cut vinyl, kept here as part of my design history.",
      "track2.label":"Vehicle graphics",
      "veh1.title":"Full wrap — Ledevit","veh1.desc":"Complete commercial vehicle graphics: branding, contact info and business type.",
      "veh2.title":"Honda Wave set","veh2.desc":"Cut vinyl for the tank and fairing of a motorcycle, ready to apply.",
      "track3.label":"From idea to real result — Custom helmet",
      "helmet1.title":"Design and vector work","helmet1.desc":"From the skull-with-mohawk sketch to vinyl ready to cut.",
      "helmet2.title":"Application","helmet2.desc":"Placing the vinyl on the helmet, piece by piece.",
      "helmet3.title":"Final result","helmet3.desc":"Finished helmet, exclusive custom design applied.",
      "track4.label":"From idea to real result — JDB wrap",
      "jdb1.title":"Design and cutting","jdb1.desc":"JDB logo designed and cut in vinyl, two-color splash style.",
      "jdb2.title":"Applying it to the car","jdb2.desc":"Placing the vinyl directly onto the car door.",
      "jdb3.title":"Final result","jdb3.desc":"Finished car, with stripes and logo applied over black paint.",
      "track5.intro":"↓ From here on: the same design instincts, applied to AI-generated work.",
      "track5.label":"Design + AI",
      "ai1.title":"Scene composition","ai1.desc":"Integration of an AI-generated character into a photorealistic environment, playing with light and interaction between subjects.",
      "ai2.title":"Conceptual portrait","ai2.desc":"Experimenting with tech ambiance and scene composition for brand content.",
      "ai3.title":"\"Mini me\" collectible","ai3.desc":"Generating a 3D character based on my own image, collectible figure style.",
      "track6.label":"Consistent character — Sami",
      "track6.sub":"The same AI-generated character, held consistent across different scenarios and everyday situations.",
      "sami0.title":"Sami in motion","sami0.desc":"First animation test of the character.",
      "samibts.title":"Behind the scenes — the workflow","samibts.desc":"The real process: the nodes and workflow in ComfyUI used to generate and keep the character consistent.",
      "samicafe.title":"At a café","samiwall.title":"A moment of rest","samicar.title":"Next to the tuned car","samishop.title":"Grocery shopping",
      "track7.label":"Content",
      "content.title":"Comedy lives on TikTok",
      "content.desc":"Sketches, characters, and daily content on <a href=\"https://www.tiktok.com/@bloskow.ai\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent);\">@bloskow.ai</a> — here the focus is the work behind the camera.",
      "prompts.title":"Free Prompts","prompts.tag":"copy & generate",
      "prompts.desc":"Build your own prompt step by step (works with Nano Banana, Gemini, ChatGPT and more), or grab one of 17 free prompts with sample image. Paste them into ChatGPT, Gemini, Google Flow, or your favorite AI image generator.",
      "prompts.copy":"Copy prompt","pack.title":"Prompt Pack — 16 areas","pack.desc":"A library of ready-to-copy prompts organized by category, with search. Works with ChatGPT, Gemini, Claude and more.","pack.view":"View details →","prompts.lib":"Prompt library","prompts.libtag":"copy & paste",
      "prompt1.title":"3D Mini Me","prompt2.title":"Chibi Music Player","prompt3.title":"Coffee Table Book",
      "prompt4.title":"Editorial Cover","prompt5.title":"Evening Gown Editorial","prompt6.title":"Streetwear Portrait",
      "prompt7.title":"Vintage Balcony Portrait","prompt8.title":"World Cup Poster","prompt9.title":"Retro Game Cover",
      "prompt10.title":"4-Outfit Lookbook","prompt11.title":"Stadium Fan Photo","prompt12.title":"Selfie with Wild Animals",
      "prompt13.title":"Chef Selfie","prompt14.title":"Podium Fashion Editorial","prompt15.title":"Selfie with Game Characters",
      "prompt15.note":"Same prompt, works for any gender — shown here on two different people.",
      "prompt16.title":"Impossible Perspective","prompt17.title":"POV: Take My Hand",
      "blog.title":"Blog","blog.tag":"Notes & process",
      "post1.title":"How I built my first design system","post2.title":"Notes on a generative AI experiment","post3.title":"Tools I use every day",
      "post.meta":"coming soon",
      "shop.title":"Shop","shop.tag":"External checkout",
      "product1.desc":"Detailed prompt to generate your own photo holding your custom Mini Me / bobblehead. Optimized, high quality, instant download.",
      "buy.now":"Buy ↗",
      "product2.title":"Next prompt pack","product2.desc":"A free pack of camera-movement prompts — bullet time, dolly, crane, orbit, tracking shots, and more — to add cinematic motion to your AI-generated videos.",
      "product3.title":"Character systems","product3.desc":"Consistent character systems, in development.",
      "soon":"Coming soon","view.shop":"View shop ↗","free":"Free","get.free":"Download free ↗",
      "footer.note":"© 2026 bloskow ai — design & artificial intelligence",
      "back.home":"← Back to home",
      "nav.aimodels":"AI Models",
      "home.ai.badge":"NEW",
      "home.ai.title":"Your next model is made with AI",
      "home.ai.text":"Videos for your brand starring AI-generated models. Pick a model, send your product, get 3 videos.",
      "home.ai.cta":"See AI models →",
      "ai.tag":"AI models for your brand",
      "ai.title":"Your next model is made with AI.",
      "ai.sub":"Pick a model, send us photos of your product or tell us about your service, and we create your videos.",
      "ai.how":"How it works",
      "ai.s1t":"Pick your model",
      "ai.s1d":"You choose the model that will present your brand.",
      "ai.s2t":"Send us your info",
      "ai.s2d":"Photos of your product, or tell us about your service.",
      "ai.s3t":"We create your videos",
      "ai.s3d":"You get 3 videos ready to post on your social media.",
      "ai.pack":"Pack",
      "ai.packname":"3 videos",
      "ai.note":"Price in Argentine pesos. Confirm availability on WhatsApp.",
      "ai.cta":"Order on WhatsApp",
      "ai.disc":"The models are 100% AI-generated, not real people.",
      "ai.cap1":"An AI model presenting different kinds of businesses.",
      "ai.more":"More examples",
      "ai.xmas.badge":"CHRISTMAS",
      "ai.xmas.title":"Christmas videos",
      "ai.xmas.d1":"Pack of 3 Christmas videos for",
      "ai.xmas.d2":"Only need one? Ask on WhatsApp.",
      "ai.xmas.cta":"Ask on WhatsApp",
      "ai.gonza.title":"Ad for Gonza Refrigeración",
      "ai.gonza.d":"An ad we made for Gonza Refrigeración: it shows the shop, the supplies and how to contact them. We can make one like this for your business.",
      "ai.gonza.cta":"I want a video like this",
      "home.xmas.badge":"CHRISTMAS",
      "home.xmas.title":"Christmas videos for your business",
      "home.xmas.text":"An AI model or Santa presenting your brand. Promo pack of 3 videos.",
      "home.xmas.cta":"See the promo →",
      "work.intro":"I'm a creative who's passionate about turning ideas into content that stands out.",
      "work.bio2":"✂️ As an editor, I care about every detail: cuts, transitions, pacing, aesthetics, and storytelling.",
      "work.bio3":"🎨 From graphic design to content editing, I want every project to have personality, creativity, and a professional finish.",
      "work.bio4":"🤖 These days I'm also exploring new ways to create and develop ideas using AI tools.",
      "work.bio5":"🚀 My goal is to combine creativity, design, editing, and new technology to make content that doesn't just look good — it communicates, connects, and leaves a mark.",
      "work.bio6":"📩 Got a project or an idea in mind? Let's make it happen. 🔥",
      "work.cta":"Get in touch",
      "service1":"Graphic design","service2":"Video editing","service3":"AI content","service4":"AI prompts & workflows",
      "blog.intro":"Notes on process, tools, and things learned along the way. Meanwhile — my latest videos, straight from TikTok and YouTube.",
      "blog.tiktok.title":"Latest on TikTok","blog.youtube.title":"Latest on YouTube","blog.youtube.cta":"Open the channel on YouTube ↗","blog.written.title":"Written posts",
      "shop.intro":"Prompt packs and downloads, checkout handled externally via Ko-fi."
    },
    es: {
      "nav.about":"Sobre mí","nav.work":"Trabajo","nav.prompts":"Prompts gratis","nav.blog":"Blog","nav.shop":"Tienda","nav.contact":"Contacto",
      "hero.eyebrow":"Diseño gráfico × inteligencia artificial",
      "hero.h1":"Diseñador expandiendo su práctica <em>hacia la inteligencia artificial.</em>",
      "hero.sub":"Portfolio personal: identidad de marca, diseño gráfico y proyectos con IA generativa. El contenido de humor vive en TikTok — acá está el trabajo de fondo.",
      "hero.cta1":"Ver trabajo","hero.cta2":"Ir a la tienda",
      "about.label":"Bienvenido a BLOSKOW.AI",
      "about.p1":"Diseñador que ahora vive entre Photoshop y prompts. Vengo del diseño gráfico y la edición de toda la vida — ahí aprendí a cuidar cada detalle.",
      "about.p2":"Hace un tiempo empecé a meterme de lleno en IA generativa, y no paré más. BLOSKOW.AI es donde esas dos cosas se juntan: mi ojo de diseñador + todo lo que la IA me deja construir hoy.",
      "about.p3":"Acá vas a ver el detrás de escena de todo esto, y pronto: prompts premium, sistemas de personajes, workflows completos. Gracias por estar acá desde el día uno. ❤️",
      "work.title":"Trabajo","work.tag":"🎨 Diseñador gráfico | Editor creativo | IA",
      "track1.label":"Identidad de marca",
      "proj1.title":"Identidad Bloskow","proj1.desc":"Logotipo y aplicación de marca en merchandising, desarrollado en Illustrator.",
      "proj2.title":"Ingrid Wilhelmi","proj2.desc":"Naming personalizado con lettering, corona y puño — estilo urbano para vinilo de corte.",
      "proj3.title":"Fitzi Gym","proj3.desc":"Isologo circular para gimnasio, resuelto en vinilo de corte a un color.",
      "proj4.title":"Facu Tatoo — Flyer","proj4.desc":"Pieza gráfica estilo warning/grunge para estudio de tatuajes.",
      "track2.intro":"↓ Trabajo anterior — gráfica vehicular y vinilo de corte, lo dejo acá como parte de mi historia de diseño.",
      "track2.label":"Gráfica vehicular",
      "veh1.title":"Ploteo integral — Ledevit","veh1.desc":"Gráfica completa de vehículo comercial: marca, datos de contacto y rubro.",
      "veh2.title":"Set Honda Wave","veh2.desc":"Vinilos de corte para tanque y carenado de moto, listos para aplicar.",
      "track3.label":"De la idea al resultado real — Casco personalizado",
      "helmet1.title":"Diseño y vectorizado","helmet1.desc":"Del boceto de calavera con mohawk al vinilo listo para cortar.",
      "helmet2.title":"Aplicación","helmet2.desc":"Colocación del vinilo sobre el casco, pieza por pieza.",
      "helmet3.title":"Resultado final","helmet3.desc":"Casco terminado, diseño exclusivo aplicado a pedido.",
      "track4.label":"De la idea al resultado real — Ploteo JDB",
      "jdb1.title":"Diseño y corte","jdb1.desc":"Logo JDB diseñado y cortado en vinilo, estilo splash a dos colores.",
      "jdb2.title":"Aplicación en el auto","jdb2.desc":"Colocación del vinilo directamente sobre la puerta del vehículo.",
      "jdb3.title":"Resultado final","jdb3.desc":"Auto terminado, con franjas y logo aplicados sobre pintura negra.",
      "track5.intro":"↓ De acá en adelante: el mismo instinto de diseño, aplicado a trabajo generado con IA.",
      "track5.label":"Diseño + IA",
      "ai1.title":"Composición de escena","ai1.desc":"Integración de personaje generado con IA en un entorno fotorrealista, jugando con luz e interacción entre sujetos.",
      "ai2.title":"Retrato conceptual","ai2.desc":"Experimentando con ambientación tech y composición de escena para contenido de marca.",
      "ai3.title":"\"Mini me\" coleccionable","ai3.desc":"Generación de un personaje 3D basado en mi propia imagen, estilo figura coleccionable.",
      "track6.label":"Personaje consistente — Sami",
      "track6.sub":"Mismo personaje generado con IA, sostenido a través de distintos escenarios y situaciones cotidianas.",
      "sami0.title":"Sami en movimiento","sami0.desc":"Primera prueba de animación del personaje.",
      "samibts.title":"Detrás de escena — el workflow","samibts.desc":"El proceso real: nodos y workflow en ComfyUI usados para generar y mantener la consistencia del personaje.",
      "samicafe.title":"En un café","samiwall.title":"Un momento de descanso","samicar.title":"Junto al auto tuneado","samishop.title":"Haciendo las compras",
      "track7.label":"Contenido",
      "content.title":"El humor vive en TikTok",
      "content.desc":"Sketches, personajes y contenido diario en <a href=\"https://www.tiktok.com/@bloskow.ai\" target=\"_blank\" rel=\"noopener\" style=\"color:var(--accent);\">@bloskow.ai</a> — acá el foco es el trabajo detrás de cámara.",
      "prompts.title":"Prompts gratis","prompts.tag":"copiar y generar",
      "prompts.desc":"Armá tu propio prompt paso a paso (sirve para Nano Banana, Gemini, ChatGPT y más), o llevate uno de los 17 prompts gratis con imagen de muestra. Pegalos en ChatGPT, Gemini, Google Flow o tu generador de IA favorito.",
      "prompts.copy":"Copiar prompt","pack.title":"Pack de prompts — 16 áreas","pack.desc":"Una biblioteca de prompts listos para copiar, ordenados por categoría y con buscador. Sirve con ChatGPT, Gemini, Claude y más.","pack.view":"Ver detalles →","prompts.lib":"Biblioteca de prompts","prompts.libtag":"copiar y pegar",
      "prompt1.title":"Mini Yo 3D","prompt2.title":"Reproductor Chibi","prompt3.title":"Libro de fotos",
      "prompt4.title":"Portada editorial","prompt5.title":"Vestido de gala","prompt6.title":"Retrato streetwear",
      "prompt7.title":"Balcón vintage","prompt8.title":"Póster mundialista","prompt9.title":"Portada retro gamer",
      "prompt10.title":"Lookbook 4 looks","prompt11.title":"Hincha en el estadio","prompt12.title":"Selfie con animales salvajes",
      "prompt13.title":"Selfie de cocinero/a","prompt14.title":"Editorial de moda en podio","prompt15.title":"Selfie con personajes de videojuego",
      "prompt15.note":"Mismo prompt, funciona para cualquier género — mostrado acá en dos personas distintas.",
      "prompt16.title":"Perspectiva imposible","prompt17.title":"POV: tomá mi mano",
      "blog.title":"Blog","blog.tag":"Notas y proceso",
      "post1.title":"Cómo armé mi primer sistema de diseño","post2.title":"Notas sobre un experimento con IA generativa","post3.title":"Herramientas que uso a diario",
      "post.meta":"próximamente",
      "shop.title":"Tienda","shop.tag":"Checkout externo",
      "product1.desc":"Prompt detallado para generar tu propia foto sosteniendo tu Mini Me / bobblehead personalizado. Optimizado, alta calidad, descarga inmediata.",
      "buy.now":"Comprar ↗",
      "product2.title":"Próximo prompt pack","product2.desc":"Un pack gratuito de prompts de movimientos de cámara — bullet time, dolly, grúa, orbital, tracking y más — para sumarle movimiento cinematográfico a tus videos generados con IA.",
      "product3.title":"Character systems","product3.desc":"Sistemas de personajes consistentes, en desarrollo.",
      "soon":"Próximamente","view.shop":"Ver tienda ↗","free":"Gratis","get.free":"Descarga gratis ↗",
      "footer.note":"© 2026 bloskow ai — diseño e inteligencia artificial",
      "back.home":"← Volver al inicio",
      "nav.aimodels":"Modelos IA",
      "home.ai.badge":"NUEVO",
      "home.ai.title":"Tu próxima modelo está hecha con IA",
      "home.ai.text":"Videos para tu marca con modelos generadas con IA. Elegís una modelo, nos mandás tu producto y recibís 3 videos.",
      "home.ai.cta":"Ver modelos IA →",
      "ai.tag":"Modelos con IA para tu marca",
      "ai.title":"Tu próxima modelo está hecha con IA.",
      "ai.sub":"Elegís una modelo, nos mandás fotos de tu producto o nos contás tu servicio, y nosotros creamos tus videos.",
      "ai.how":"Cómo funciona",
      "ai.s1t":"Elegís una modelo",
      "ai.s1d":"Elegís la modelo que va a presentar tu marca.",
      "ai.s2t":"Nos mandás tu info",
      "ai.s2d":"Fotos de tu producto, o nos contás tu servicio.",
      "ai.s3t":"Nosotros creamos tus videos",
      "ai.s3d":"Recibís 3 videos listos para publicar en tus redes.",
      "ai.pack":"Pack",
      "ai.packname":"3 videos",
      "ai.note":"Precio en pesos argentinos. Confirmá disponibilidad por WhatsApp.",
      "ai.cta":"Pedilo por WhatsApp",
      "ai.disc":"Las modelos son 100% generadas con IA, no son personas reales.",
      "ai.cap1":"Una modelo con IA presentando distintos tipos de negocio.",
      "ai.more":"Más ejemplos",
      "ai.xmas.badge":"NAVIDAD",
      "ai.xmas.title":"Videos navideños",
      "ai.xmas.d1":"Pack de 3 videos navideños por",
      "ai.xmas.d2":"¿Necesitás solo uno? Consultá por WhatsApp.",
      "ai.xmas.cta":"Consultar por WhatsApp",
      "ai.gonza.title":"Publicidad para Gonza Refrigeración",
      "ai.gonza.d":"Una publicidad que hicimos para Gonza Refrigeración: muestra el local, los insumos y cómo contactarlos. Podemos hacer una así para tu negocio.",
      "ai.gonza.cta":"Quiero un video así",
      "home.xmas.badge":"NAVIDAD",
      "home.xmas.title":"Videos navideños para tu negocio",
      "home.xmas.text":"Una modelo con IA o un Papá Noel presentando tu marca. Promo de 3 videos.",
      "home.xmas.cta":"Ver la promo →",
      "work.intro":"Soy un creativo apasionado por transformar ideas en contenido que destaque.",
      "work.bio2":"✂️ Como editor, me gusta cuidar cada detalle: cortes, transiciones, ritmo, estética y narrativa.",
      "work.bio3":"🎨 Desde el diseño gráfico hasta la edición de contenido, busco que cada proyecto tenga personalidad, creatividad y un acabado profesional.",
      "work.bio4":"🤖 Actualmente también estoy explorando nuevas formas de crear y desarrollar ideas utilizando herramientas de Inteligencia Artificial.",
      "work.bio5":"🚀 Mi objetivo es combinar creatividad, diseño, edición y nuevas tecnologías para crear contenido que no solo se vea bien, sino que también transmita, conecte y deje huella.",
      "work.bio6":"📩 ¿Tienes un proyecto o una idea en mente? Hagámosla realidad. 🔥",
      "work.cta":"Contáctame",
      "service1":"Diseño gráfico","service2":"Edición de video","service3":"Contenido con IA","service4":"Prompts & workflows IA",
      "blog.intro":"Notas sobre el proceso, herramientas y cosas aprendidas en el camino. Mientras tanto — mis últimos videos, directo de TikTok y YouTube.",
      "blog.tiktok.title":"Últimos en TikTok","blog.youtube.title":"Últimos en YouTube","blog.youtube.cta":"Abrir el canal en YouTube ↗","blog.written.title":"Notas escritas",
      "shop.intro":"Packs de prompts y descargas, el checkout se maneja afuera vía Ko-fi."
    }
  };

  var currentLang = 'en';
  function setLang(lang){
    currentLang = lang;
    document.documentElement.lang = lang;
    document.getElementById('lang-en').classList.toggle('active', lang==='en');
    document.getElementById('lang-es').classList.toggle('active', lang==='es');
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var key = el.getAttribute('data-i18n');
      var val = translations[lang][key];
      if(val === undefined) return;
      if(el.hasAttribute('data-i18n-html')){
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });
  }
