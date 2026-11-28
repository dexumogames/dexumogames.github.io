(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// kaydırınca belirme
var rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window&&!still){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});rv.forEach(function(el,i){el.style.transitionDelay=(el.dataset.d||0)+'ms';io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});
// slayt
document.querySelectorAll('.shots').forEach(function(box){var im=box.querySelectorAll('img'),d=box.nextElementSibling,k=0,t;if(!im.length)return;
 var dots=[];if(d&&d.classList.contains('dots'))im.forEach(function(_,i){var b=document.createElement('b');b.onclick=function(){go(i);loop()};d.appendChild(b);dots.push(b)});
 function go(i){im[k].classList.remove('on');dots[k]&&dots[k].classList.remove('on');k=(i+im.length)%im.length;im[k].classList.add('on');dots[k]&&dots[k].classList.add('on')}
 function loop(){clearInterval(t);if(!still)t=setInterval(function(){go(k+1)},4200)}
 go(0);loop()});
// büyük görüntü
var lb=document.querySelector('.lb');if(lb){var li=lb.querySelector('img');document.querySelectorAll('.gal img').forEach(function(g){g.onclick=function(){li.src=g.src;li.alt=g.alt;lb.classList.add('on')}});lb.onclick=function(){lb.classList.remove('on')};addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})}
// altın toz
var c=document.getElementById('dust');if(!c||still)return;var x=c.getContext('2d'),W,H,P=[];
function sz(){W=c.width=innerWidth;H=c.height=innerHeight}sz();addEventListener('resize',sz);
for(var i=0;i<42;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,v:Math.random()*.35+.08,a:Math.random()*6});
(function f(){x.clearRect(0,0,W,H);P.forEach(function(p){p.y-=p.v;p.a+=.02;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}x.globalAlpha=.35+.35*Math.sin(p.a);x.fillStyle='#f0c46a';x.beginPath();x.arc(p.x+Math.sin(p.a)*6,p.y,p.r,0,7);x.fill()});requestAnimationFrame(f)})();
})();
