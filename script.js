
var $=function(s){return document.querySelector(s)};
$('#yr').textContent=new Date().getFullYear();
// color-cycling background
var hs=[200,280,330,150,30,240],hi=0;setInterval(function(){hi=(hi+1)%hs.length;document.documentElement.style.setProperty('--h',hs[hi])},4000);
// typing hooks
var H=['Your trusted technology partner.','Agents that work while you sleep.','One laptop. One agent. Unlimited tasks.','Days of work, done in bulk.','From idea to automation.'],hl=0,hc=0,del=false,hk=$('#hk');
(function t(){var s=H[hl];hc+=del?-1:1;hk.textContent=s.slice(0,hc);var d=del?30:60;if(!del&&hc==s.length){del=true;d=1500}else if(del&&hc==0){del=false;hl=(hl+1)%H.length;d=400}setTimeout(t,d)})();
// shatter text
['#shat','#shat2'].forEach(function(id){var e=$(id),tx=e.textContent;e.textContent='';e.setAttribute('aria-label',tx);tx.split('').forEach(function(c){var s=document.createElement('span');s.textContent=c==' '?'\u00a0':c;e.appendChild(s)})});
function sc(){document.querySelectorAll('.sh span').forEach(function(s){s.style.setProperty('--x',(Math.random()*160-80)+'px');s.style.setProperty('--y',(Math.random()*160-80)+'px');s.style.setProperty('--r',(Math.random()*180-90)+'deg')})}
sc();setInterval(function(){sc();document.querySelectorAll('.sh').forEach(function(e){e.classList.add('br')});setTimeout(function(){document.querySelectorAll('.sh').forEach(function(e){e.classList.remove('br')})},1300)},4500);
// ticker
var w=['AI AGENTS','AUTOMATION','SEO TOOLS','VIDEO STUDIO','ACCR','GROWTH STUDIO','CALL AGENTS','URDU • HINDI • ENGLISH'].map(function(x){return '<span>'+x+'</span>'}).join('');$('#tk').innerHTML=w+w;
// terminal
var L=['> reading screen…','> clicking the right button','> task saved to memory','> routine finished ✓'],li=0,tm=$('#term');setInterval(function(){tm.innerHTML=L.slice(0,li%5).join('<br>');li++},1100);
// reverse ticker
var w2=[];for(var q=0;q<8;q++)w2.push('<span>WAFADAR AI</span><span>✦ WAFADAR AI</span>');$('#tk2').innerHTML=w2.join('');
// tech chips
[['Python','#ffd43b'],['Inno Setup','#3dffa0'],['Electron','#18d9ff'],['Node.js','#7bd88f'],['JavaScript','#ffc83d'],['Chrome Extensions','#4da3ff'],['Supabase','#3ecf8e'],['Gemini API','#a97bff'],['FFmpeg','#ff7a3d'],['Windows Build','#18d9ff'],['Voice Agents','#ff4fa3'],['Mobile Apps','#ffc83d']].forEach(function(c,i){var s=document.createElement('span');s.className='chip';s.textContent=c[0];s.style.setProperty('--a',c[1]);s.style.animationDelay=(-i*.4)+'s';$('#chips').appendChild(s)});
// code typing
var CS=['<em>import</em> wafadar\n\nagent = wafadar.<u>Agent</u>("ACCR")\nagent.<u>find_clients</u>(target=<u>50</u>)\nagent.<u>speak</u>("Daily report ready")','[<u>Setup</u>]\nAppName=Wafadar AI\nDefaultDirName={pf}\\Wafadar\n[<u>Files</u>]\nSource="dist\\*"; DestDir={app}\n<em>; installer built automatically</em>','<em>const</em> task = <u>await</u> agent.<u>readScreen</u>();\n<em>await</em> agent.<u>click</u>(task.button);\nmemory.<u>save</u>(task);\n<em>// works like a person</em>'],ci=0,cp=0,cd=$('#cd');
(function ty(){var s=CS[ci],raw=s,out='',inT=false,n=0,i=0;for(;i<raw.length&&n<cp;i++){out+=raw[i];if(raw[i]=='<')inT=true;if(raw[i]=='>')inT=false;if(!inT)n++}if(inT){var j=raw.indexOf('>',i);out+=raw.slice(i,j+1)}cd.innerHTML=out+'<span style="color:#fff">▌</span>';cp++;if(cp>raw.replace(/<[^>]+>/g,'').length+25){cp=0;ci=(ci+1)%CS.length}setTimeout(ty,38)})();
// cursor glow + card tilt
var gl=$('#glow');document.addEventListener('pointermove',function(e){gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px'});
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform='perspective(700px) rotateY('+x*12+'deg) rotateX('+-y*12+'deg) translateY(-8px)'});c.addEventListener('pointerleave',function(){c.style.transform=''})});
var v1=document.querySelector('.phone video');$('#v2').src=v1.getAttribute('src');
// reveal
var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting)x.target.classList.add('on')})},{threshold:.15});document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
// stars + feedback to WhatsApp
var r=0;document.querySelectorAll('#st b').forEach(function(b,i){b.onclick=function(){r=i+1;document.querySelectorAll('#st b').forEach(function(x,j){x.classList.toggle('on',j<r)})}});
$('#fb').onsubmit=function(e){e.preventDefault();var m='Wafadar AI - '+$('#ty').value+'\nName: '+$('#nm').value+'\nPhone: '+$('#ph').value+(r?'\nRating: '+r+'/5':'')+'\n'+$('#ms').value;window.open('https://wa.me/923407448462?text='+encodeURIComponent(m),'_blank')};
