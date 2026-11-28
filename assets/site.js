(function(){
var d=document,t=d.getElementById("mob-toggle"),w=d.getElementById("mob-drawer"),o=d.getElementById("mob-overlay"),c=d.getElementById("mob-close");
function set(on){if(!w)return;w.classList[on?"add":"remove"]("open");o.classList[on?"add":"remove"]("open");w.setAttribute("aria-hidden",on?"false":"true");t.setAttribute("aria-expanded",on?"true":"false");d.documentElement.style.overflow=on?"hidden":"";}
if(t){t.addEventListener("click",function(){set(true);});}
if(c){c.addEventListener("click",function(){set(false);});}
if(o){o.addEventListener("click",function(){set(false);});}
d.addEventListener("keydown",function(e){if(e.key==="Escape")set(false);});
var mq=window.matchMedia("(min-width:901px)");
(mq.addEventListener?mq.addEventListener("change",function(e){if(e.matches)set(false);}):mq.addListener(function(e){if(e.matches)set(false);}));
})();
