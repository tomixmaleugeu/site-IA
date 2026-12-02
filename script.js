(function(){
  var root=document.documentElement;
  function $(s){return document.querySelector(s)}

  /* Thème clair / sombre */
  var btn=$("#themeBtn");
  function currentTheme(){
    var t=root.getAttribute("data-theme");
    if(t) return t;
    return matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
  }
  function applyTheme(t){root.setAttribute("data-theme",t);btn.textContent=t==="dark"?"☀️":"🌙"}
  var saved=null;
  try{saved=localStorage.getItem("theme")}catch(e){}
  applyTheme(saved||currentTheme());
  btn.addEventListener("click",function(){
    var n=currentTheme()==="dark"?"light":"dark";
    applyTheme(n);
    try{localStorage.setItem("theme",n)}catch(e){}
  });

  /* Compétences */
  var skills=[["HTML / CSS",95],["JavaScript",88],["React",80],["Accessibilité",85],["Node.js",70],["Figma",75]];
  $("#skills").innerHTML=skills.map(function(s){
    return '<div class="reveal"><div class="skill-top"><span>'+s[0]+'</span><span>'+s[1]+' %</span></div><div class="track"><div class="fill" data-w="'+s[1]+'"></div></div></div>';
  }).join("");

  /* Projets + filtres + carrousel */
  var projects=[
    {t:"Aspi'Promo",c:"Web",i:"🧹",d:"Boutique fictive d’aspirateurs avec des offres spéciales.",href:"boutique.html",offer:{product:"Aspirateur sans fil",discount:"-35 %",price:"129,90 €",oldPrice:"199,90 €"}},
    {t:"Application météo",c:"Mobile",i:"⛅",d:"Prévisions à 7 jours, géolocalisation."},
    {t:"Refonte d’identité",c:"Design",i:"🎨",d:"Charte graphique et kit d’interface."},
    {t:"Tableau de bord",c:"Web",i:"📊",d:"Visualisation de données en temps réel."},
    {t:"Suivi d’habitudes",c:"Mobile",i:"✅",d:"App de routines avec rappels."},
    {t:"Système de design",c:"Design",i:"🧩",d:"Bibliothèque de composants documentée."}
  ];
  var cats=["Tous"].concat(projects.map(function(p){return p.c}).filter(function(v,i,a){return a.indexOf(v)===i}));
  var active="Tous",slides=$("#slides"),filters=$("#filters");
  function renderFilters(){
    filters.innerHTML=cats.map(function(c){return '<button class="chip" aria-pressed="'+(c===active)+'" data-c="'+c+'">'+c+'</button>'}).join("");
  }
  function renderSlides(){
    var list=projects.filter(function(p){return active==="Tous"||p.c===active});
    slides.innerHTML=list.map(function(p){
      var offer=p.offer?'<div class="offer"><strong>'+p.offer.discount+'</strong><span>'+p.offer.product+'<br><b>'+p.offer.price+'</b> <del>'+p.offer.oldPrice+'</del></span></div>':"";
      var tag=p.href?"a":"article",attrs=p.href?' href="'+p.href+'" aria-label="Découvrir la boutique Aspi’Promo"':"";
      return '<'+tag+' class="card'+(p.href?" project-link":"")+'"'+attrs+'><div class="thumb" aria-hidden="true">'+p.i+'</div><div class="body"><span class="tag">'+p.c+'</span><h3>'+p.t+'</h3><p class="muted">'+p.d+'</p>'+offer+'</div></'+tag+'>';
    }).join("");
    slides.scrollTo({left:0});
    $("#count").textContent=list.length+(list.length>1?" projets":" projet");
  }
  filters.addEventListener("click",function(e){
    var b=e.target.closest(".chip");if(!b)return;
    active=b.dataset.c;renderFilters();renderSlides();
  });
  function step(dir){
    var c=slides.querySelector(".card");if(!c)return;
    slides.scrollBy({left:dir*(c.offsetWidth+16),behavior:"smooth"});
  }
  $("#prev").addEventListener("click",function(){step(-1)});
  $("#next").addEventListener("click",function(){step(1)});
  slides.addEventListener("keydown",function(e){
    if(e.key==="ArrowRight")step(1);
    if(e.key==="ArrowLeft")step(-1);
  });
  renderFilters();renderSlides();

  /* Validation en temps réel + envoi */
  var rules={
    name:function(v){return v.trim().length>=2?"":"Entrez au moins 2 caractères."},
    email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())?"":"Entrez une adresse e-mail valide."},
    msg:function(v){return v.trim().length>=10?"":"Votre message doit faire au moins 10 caractères."}
  };
  var fields={name:$("#name"),email:$("#email"),msg:$("#msg")};
  function check(k){
    var err=rules[k](fields[k].value),box=fields[k].closest(".field");
    $("#e-"+k).textContent=err;
    box.classList.toggle("invalid",!!err);
    box.classList.toggle("valid",!err);
    return !err;
  }
  Object.keys(fields).forEach(function(k){fields[k].addEventListener("input",function(){check(k)});fields[k].addEventListener("blur",function(){check(k)})});
  var CONTACT_EMAIL="camille@exemple.fr"; /* ← remplacez par votre adresse */
  $("#form").addEventListener("submit",function(e){
    e.preventDefault();
    var ok=Object.keys(fields).map(check).every(Boolean);
    var st=$("#status");
    if(!ok){st.style.color="var(--danger)";st.textContent="Corrigez les champs en rouge avant d’envoyer.";return}
    var subject=encodeURIComponent("Message de "+fields.name.value.trim());
    var body=encodeURIComponent(fields.msg.value.trim()+"\n\n— "+fields.name.value.trim()+" ("+fields.email.value.trim()+")");
    window.location.href="mailto:"+CONTACT_EMAIL+"?subject="+subject+"&body="+body;
    st.style.color="var(--ok)";st.textContent="Merci ! Votre messagerie s’ouvre pour finaliser l’envoi.";
    e.target.reset();
    Object.keys(fields).forEach(function(k){fields[k].closest(".field").classList.remove("valid","invalid")});
  });

  /* Compteur de visites */
  var n=1;
  try{n=(parseInt(localStorage.getItem("visits"),10)||0)+1;localStorage.setItem("visits",n)}catch(e){}
  $("#visits").textContent="Vos visites sur ce site : "+n;

  /* Animations d’entrée */
  var els=document.querySelectorAll(".reveal");
  function showAll(){els.forEach(function(el){el.classList.add("in")});document.querySelectorAll(".fill").forEach(function(f){f.style.width=f.dataset.w+"%"})}
  if(!("IntersectionObserver" in window)){showAll();return}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(!en.isIntersecting)return;
      en.target.classList.add("in");
      var f=en.target.querySelector(".fill");if(f)f.style.width=f.dataset.w+"%";
      io.unobserve(en.target);
    });
  },{threshold:.15});
  els.forEach(function(el,i){el.style.transitionDelay=(i%4)*70+"ms";io.observe(el)});
})();
