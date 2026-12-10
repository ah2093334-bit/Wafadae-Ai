(function(){
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
var h=document.querySelector('header');function sc(){if(h)h.classList.toggle('scrolled',window.scrollY>20)}sc();addEventListener('scroll',sc,{passive:true});
var els=document.querySelectorAll('article,section>h2,section>.eyebrow,section>p,.placeholder,.contactlinks');els.forEach(function(e){e.classList.add('rv')});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
document.querySelectorAll('article').forEach(function(a){a.addEventListener('pointermove',function(e){var r=a.getBoundingClientRect();a.style.setProperty('--mx',(e.clientX-r.left)+'px');a.style.setProperty('--my',(e.clientY-r.top)+'px')})});
})();
