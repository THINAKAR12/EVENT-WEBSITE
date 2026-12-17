var menu=document.getElementById('menu');
document.getElementById('burger').onclick=function(){menu.classList.toggle('open')};
menu.onclick=function(e){if(e.target.tagName==='A')menu.classList.remove('open')};
document.querySelectorAll('.tabs').forEach(function(tabs){tabs.querySelectorAll('.tab').forEach(function(b){b.onclick=function(){
  tabs.querySelectorAll('.tab').forEach(function(x){x.classList.remove('on')});b.classList.add('on');
  tabs.parentNode.querySelectorAll('[data-g]').forEach(function(g){g.classList.toggle('hidden',g.dataset.g!==b.dataset.t)});
}})});
document.querySelectorAll('.q button').forEach(function(b){b.onclick=function(){b.parentNode.classList.toggle('open')}});
(function(){var s=document.getElementById('slider');if(!s)return;
var t=s.querySelector('.track'),n=t.children.length,i=0,timer,dots=s.querySelector('.dots');
for(var k=0;k<n;k++){(function(k){var b=document.createElement('button');b.setAttribute('aria-label','Slide '+(k+1));b.onclick=function(){go(k);play()};dots.appendChild(b)})(k)}
var br=document.createElement('div');br.className='bar';s.appendChild(br);
function bar(){br.classList.remove('run');void br.offsetWidth;br.classList.add('run')}
function go(x){i=(x+n)%n;t.style.transform='translateX(-'+i*100+'%)';[].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===i)});[].forEach.call(t.children,function(c,j){c.classList.toggle('on',j===i)});bar()}
function play(){clearInterval(timer);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;timer=setInterval(function(){go(i+1)},4500)}
var x0=null;s.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
s.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40){go(i+(d<0?1:-1));play()}x0=null});
s.addEventListener('mouseenter',function(){clearInterval(timer)});s.addEventListener('mouseleave',function(){play();bar()});
go(0);play()})();
window.addEventListener('scroll',function(){document.querySelector('header').classList.toggle('scrolled',scrollY>20)},{passive:true});
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
var sel='.card,.step,.tile,.q,.hi,.eyebrow,section h2,.rule,.lead,.logobox,.contact p,.about p,.cta,form,.band .wrap>*';
var els=document.querySelectorAll(sel),map=new Map();
els.forEach(function(e){if(e.closest('.slider'))return;var c=map.get(e.parentNode)||0;map.set(e.parentNode,c+1);e.classList.add('rv');e.style.transitionDelay=Math.min(c,8)*70+'ms'});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;var e=en.target;e.classList.add('in');io.unobserve(e);
  var d=parseFloat(e.style.transitionDelay)||0;setTimeout(function(){e.classList.remove('rv');e.style.transitionDelay=''},900+d)})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)})})();
// front-end validation only; later these forms will POST to Django
document.querySelectorAll('form.enqform').forEach(function(f){f.onsubmit=function(e){
  e.preventDefault();var ok=true;
  f.querySelectorAll('.err').forEach(function(x){x.textContent=''});
  function bad(n,m){f.elements[n].parentNode.querySelector('.err').textContent=m;ok=false}
  if(!f.elements.name.value.trim())bad('name','Please enter your name');
  if(!/^[0-9+\s-]{8,15}$/.test(f.elements.phone.value.trim()))bad('phone','Enter a valid phone number');
  if(f.elements.email&&f.elements.email.value&&!/^\S+@\S+\.\S+$/.test(f.elements.email.value))bad('email','Enter a valid email');
  if(ok){f.querySelector('.ok').style.display='block';f.reset()}
}});
