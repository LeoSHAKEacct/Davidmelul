/* Google Analytics 4 for davidmelul.com.
   Set GA_ID to a G- Measurement ID or a GTM- Google tag ID; empty = off. */
(function(){
  var GA_ID = "GTM-WT4FWVL9"; // Google tag from the "David Melul" Analytics account
  if(!GA_ID || /localhost|127\.0\.0\.1/.test(location.hostname)) return;
  var gtm=/^GTM-/.test(GA_ID);
  var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/"+(gtm?"gtm.js":"gtag/js")+"?id="+GA_ID;document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){dataLayer.push(arguments)};
  gtag("js",new Date());
  if(!gtm) gtag("config",GA_ID,{page_title:document.title});
  gtag("set","user_properties",{site_language:localStorage.getItem("dm-lang")||"es"});
  function ev(name,params){gtag("event",name,params||{})}
  window.dmTrack=ev;
  // Which section a click came from
  function where(el){var s=el.closest("section,header,footer,nav,.modal,[id]");return s?(s.id||s.className||s.tagName).toString().slice(0,40):"page"}
  document.addEventListener("click",function(e){
    var a=e.target.closest("a,button");if(!a)return;
    var h=a.getAttribute("href")||"";
    var label=(a.textContent||"").trim().slice(0,60);
    if(/wa\.me|whatsapp/i.test(h)) ev("whatsapp_click",{section:where(a),label:label});
    else if(/^mailto:/i.test(h)) ev("email_click",{section:where(a),label:label});
    else if(/^tel:/i.test(h)) ev("phone_click",{section:where(a)});
    else if(/nobe-parc/i.test(h)) ev("tour_open",{section:where(a)});
    else if(/instagram|facebook|youtube/i.test(h)) ev("social_click",{network:h.replace(/^https?:\/\/(www\.)?/,"").split(/[./]/)[0]});
    else if(a.classList.contains("guide")) ev("guide_open",{guide:label});
    else if(a.closest(".lang")) ev("language_change",{language:label});
  },true);
  // Scroll depth and sections reached
  var seen={};
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting&&!seen[x.target.id]){seen[x.target.id]=1;ev("section_view",{section:x.target.id})}})},{threshold:.35});
    addEventListener("load",function(){document.querySelectorAll("section[id]").forEach(function(s){io.observe(s)})});
  }
  document.addEventListener("submit",function(e){ev("generate_lead",{form:e.target.id||"form",page:location.pathname})},true);
  var calcUsed=false;
  document.addEventListener("input",function(e){if(!calcUsed&&e.target.closest&&e.target.closest("#calculadora,#calc,.calc")){calcUsed=true;ev("calculator_used",{page:location.pathname})}},true);
})();
