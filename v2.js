(function(){
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
var rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window&&!still){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(el){el.style.transitionDelay=(el.dataset.d||0)+'ms';io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});
document.querySelectorAll('.screen').forEach(function(box){var im=box.querySelectorAll('img'),d=box.parentNode.nextElementSibling,k=0,t,dots=[];if(!im.length)return;
 if(d&&d.classList.contains('dots'))im.forEach(function(_,i){var b=document.createElement('b');b.onclick=function(){go(i);loop()};d.appendChild(b);dots.push(b)});
 function go(i){im[k].classList.remove('on');dots[k]&&dots[k].classList.remove('on');k=(i+im.length)%im.length;im[k].classList.add('on');dots[k]&&dots[k].classList.add('on')}
 function loop(){clearInterval(t);if(!still)t=setInterval(function(){go(k+1)},4000)}
 go(0);loop()});
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
var lb=document.querySelector('.lb');if(lb){var li=lb.querySelector('img');document.querySelectorAll('.gal img').forEach(function(g){g.onclick=function(){li.src=g.src;li.alt=g.alt;lb.classList.add('on')}});lb.onclick=function(){lb.classList.remove('on')};addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})}
// yazı açılışı
document.querySelectorAll('h1').forEach(function(h){if(still)return;var n=0;(function walk(el){[].slice.call(el.childNodes).forEach(function(x){if(x.nodeType==3){var f=document.createDocumentFragment();x.textContent.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}var s=document.createElement('span');s.className='w';s.textContent=w;s.style.animationDelay=(n++*90)+'ms';f.appendChild(s)});x.parentNode.replaceChild(f,x)}else if(x.nodeType==1&&x.classList.contains('gr')){x.classList.add('w');x.style.animationDelay=(n++*90)+'ms'}else if(x.nodeType==1&&x.tagName!='BR')walk(x)})})(h)});
// sayaç
var st=document.querySelectorAll('.stat b');if(st.length&&'IntersectionObserver' in window&&!still){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;so.unobserve(e.target);var el=e.target,to=+el.textContent,t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)})},{threshold:.5});st.forEach(function(b){so.observe(b)})}
// kaydırma çubuğu
var pr=document.createElement('div');pr.className='prog';document.body.appendChild(pr);addEventListener('scroll',function(){var h=document.documentElement;pr.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
// cihaz eğimi
document.querySelectorAll('.device').forEach(function(d){if(still||!matchMedia('(pointer:fine)').matches)return;d.addEventListener('pointermove',function(e){var r=d.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;d.style.transform='perspective(1200px) rotateY('+(x*14)+'deg) rotateX('+(-y*10)+'deg)'});d.addEventListener('pointerleave',function(){d.style.transform=''})});
// parçacık ağı
var cv=document.getElementById('fx');if(cv&&!still){var g=cv.getContext('2d'),W,H,P=[],N=innerWidth<700?28:60,dpr=Math.min(2,devicePixelRatio||1);
 function rs(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener('resize',rs);
 for(var i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,c:Math.random()<.5?'240,196,106':'63,209,181'});
 var run=true;document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)requestAnimationFrame(loop)});
 function loop(){if(!run)return;g.clearRect(0,0,W,H);for(var i=0;i<N;i++){var p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;g.fillStyle='rgba('+p.c+',.7)';g.beginPath();g.arc(p.x,p.y,1.3,0,7);g.fill();for(var k=i+1;k<N;k++){var q=P[k],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;if(d<13000){g.strokeStyle='rgba('+p.c+','+(.14*(1-d/13000))+')';g.lineWidth=.6;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}}requestAnimationFrame(loop)}
 requestAnimationFrame(loop)}
})();
