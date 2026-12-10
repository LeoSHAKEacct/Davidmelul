/* Sends every contact-form lead to GoHighLevel (Inbound Webhook trigger).
   Paste the webhook URL from GHL below; empty = off. WhatsApp/email still open as before. */
(function(){
  var GHL_WEBHOOK = "";
  // Remember where the visitor came from (first landing of the session)
  try{
    var q=new URLSearchParams(location.search),src={};
    ["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid","fbclid"].forEach(function(k){if(q.get(k))src[k]=q.get(k)});
    if(!sessionStorage.getItem("dm-src"))sessionStorage.setItem("dm-src",JSON.stringify(Object.assign({landing_page:location.pathname,referrer:document.referrer||"direct"},src)));
  }catch(e){}
  function send(form,channel){
    var g=function(n){return form.elements[n]?(form.elements[n].value||"").trim():""};
    if(!g("n")||!GHL_WEBHOOK)return;
    var d=new URLSearchParams();
    var add=function(k,v){if(v)d.append(k,v)};
    add("first_name",g("n"));add("last_name",g("a"));add("email",g("e"));add("phone",g("p"));
    add("interest",g("i"));add("message",g("m"));add("channel",channel);
    add("page",location.pathname);add("page_title",document.title);
    add("language",localStorage.getItem("dm-lang")||"es");
    add("source","davidmelul.com website");
    try{var s=JSON.parse(sessionStorage.getItem("dm-src")||"{}");for(var k in s)add(k,s[k])}catch(e){}
    var ok=navigator.sendBeacon&&navigator.sendBeacon(GHL_WEBHOOK,d);
    if(!ok)fetch(GHL_WEBHOOK,{method:"POST",mode:"no-cors",keepalive:true,body:d}).catch(function(){});
  }
  addEventListener("DOMContentLoaded",function(){
    var f=document.getElementById("form");if(!f)return;
    f.addEventListener("submit",function(){send(f,"whatsapp")},true);
    var m=document.getElementById("mailBtn");if(m)m.addEventListener("click",function(){send(f,"email")},true);
  });
})();
