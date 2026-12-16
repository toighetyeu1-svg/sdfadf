(()=>{const C=window.CONFIG,$=i=>document.getElementById(i),RM=matchMedia("(prefers-reduced-motion:reduce)").matches;if(RM)document.documentElement.classList.add("rm");
const T=(i,t)=>{const e=$(i);if(e)e.textContent=t},I=(i,s)=>{const e=$(i);e.src=s;e.onerror=()=>{e.onerror=null;e.style.background="#5a4020"}};
T("cvName",C.name);T("cvSchool",C.school+" · "+C.className);T("cvDate","Niên khóa "+C.year+" · "+C.dateText);
I("cvImg",C.coverPhoto);I("hImg",C.coverPhoto);I("hImg2",C.stackPhoto);I("hFloat",C.floatPhoto);I("fImg",C.avatar);
T("hSchool",C.school);T("hClass",C.className);T("hYear",C.year);T("hName",C.name);T("hDate",C.dateText);T("hTime",C.timeText+"  "+C.school);
T("lName",C.fullName);T("evT",C.eventTitle);T("tT",C.timeText);T("tD",C.dateText);T("vN",C.venueName);T("vA",C.venueAddr);T("fThanks",C.thanks);T("fName","— Ngọc Ruby");T("qt",C.quote);if(C.musicCredit)T("fCred",C.musicCredit);
const d=new Date(C.eventDate);T("stub",C.stubText+" "+String(d.getDate()).padStart(2,"0")+"/"+String(d.getMonth()+1).padStart(2,"0"));
$("mapBtn").href=$("mapBtn2").href=C.mapsUrl;
$("wv").setAttribute("d","M0 40V20"+Array.from({length:40},(_,i)=>"L"+(i*30+15)+" "+(i%2?20:0)).join("")+"L1200 20V40Z");
$("tl").innerHTML=C.timeline.map((t,n)=>`<li style="--i:${n}"><b>${t[0]}</b><i></i><span>${t[1]}</span></li>`).join("");
// calendar
T("cMo","Tháng "+(d.getMonth()+1));T("cYr","Năm "+d.getFullYear());
{const first=(new Date(d.getFullYear(),d.getMonth(),1).getDay()+6)%7,n=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();
$("cg").innerHTML=["T2","T3","T4","T5","T6","T7","CN"].map(x=>`<b>${x}</b>`).join("")+"<span></span>".repeat(first)+Array.from({length:n},(_,i)=>`<span class="${i+1===d.getDate()?"on":""}">${i+1}</span>`).join("")}
// reel
const trk=$("track"),reel=$("reel");trk.innerHTML=`<div class="fr card">Những khoảnh khắc ta giữ lại</div>`+C.photos.map((p,i)=>`<figure class="fr" data-i="${i}"><img loading="lazy" width="300" height="400" alt="${p.alt}" src="${p.src}"><figcaption>${p.cap}</figcaption></figure>`).join("")+`<div class="fr card">Hẹn gặp ở ngày vui</div>`;
trk.querySelectorAll("img").forEach(e=>e.onerror=()=>e.style.background="#5a4020");
trk.onclick=e=>{const f=e.target.closest("[data-i]");if(f)lb(+f.dataset.i)};
let cur=0;const L=$("lb");function lb(i){const n=C.photos.length;cur=(i+n)%n;const p=C.photos[cur];$("lbImg").src=p.src;$("lbImg").alt=p.alt;T("lbCap",p.cap);L.hidden=false}
$("lbX").onclick=()=>L.hidden=true;$("lbP").onclick=()=>lb(cur-1);$("lbN").onclick=()=>lb(cur+1);L.onclick=e=>{if(e.target===L)L.hidden=true};
addEventListener("keydown",e=>{if(L.hidden)return;if(e.key==="Escape")L.hidden=true;if(e.key==="ArrowLeft")lb(cur-1);if(e.key==="ArrowRight")lb(cur+1)});
let sx=0;L.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});L.addEventListener("touchend",e=>{const x=e.changedTouches[0].clientX-sx;if(Math.abs(x)>50)lb(cur+(x<0?1:-1))});
// scroll engine (1 rAF per frame)
let tick=false,lastY=0,vel=0;const rails=document.querySelectorAll(".rail"),ph=$("photos");
function frame(){tick=false;const y=scrollY;vel=vel*.82+(y-lastY)*.18;lastY=y;const max=document.documentElement.scrollHeight-innerHeight||1,p=y/max;
rails.forEach(r=>r.style.setProperty("--sy",-y*.6+"px"));$("bar").style.transform=`scaleX(${p})`;T("fno","▶ "+String(Math.round(p*240)).padStart(3,"0"));
if(!RM){const sk=Math.max(-1.6,Math.min(1.6,vel*.05));document.body.style.setProperty("--sk",sk+"deg");document.querySelector(".ht").style.transform=`translateY(${Math.min(y,innerHeight)*-.05}px)`;const qb=$("qt").getBoundingClientRect(),qc=(qb.top+qb.height/2-innerHeight/2)/innerHeight;$("qt").style.transform=`rotate(${-2.5+qc*7}deg) scale(${1.05-Math.min(Math.abs(qc),1)*.14})`;if(Math.abs(vel)>.15)req();ph.style.transform=`rotate(-3deg) translateY(${Math.min(y,innerHeight)*-.08}px)`;
const r=reel.getBoundingClientRect(),h=reel.offsetHeight-innerHeight,q=Math.min(1,Math.max(0,-r.top/h)),w=trk.scrollWidth-innerWidth;trk.style.transform=`translate3d(${-q*w}px,0,0)`;document.body.style.setProperty("--bars",q>0&&q<1?Math.pow(Math.sin(q*Math.PI),.35).toFixed(3):0);
trk.querySelectorAll(".fr").forEach(f=>{const b=f.getBoundingClientRect(),c=Math.abs(b.left+b.width/2-innerWidth/2)/innerWidth,s=1.08-Math.min(c,.6)*.35;f.style.transform=`scale(${s}) rotate(${(b.left+b.width/2-innerWidth/2)/innerWidth*-5}deg)`;const im=f.firstElementChild;if(im&&im.tagName==="IMG")im.style.transform=`translateX(${(b.left+b.width/2-innerWidth/2)*-.07}px) scale(1.16)`;f.style.filter=`brightness(${1.1-Math.min(c,.7)*.6}) saturate(${1.2-c*.5})`})}}
const req=()=>{if(!tick){tick=true;requestAnimationFrame(frame)}};addEventListener("scroll",req,{passive:true});addEventListener("resize",req);
if(!RM&&matchMedia("(hover:hover)").matches)addEventListener("mousemove",e=>{const x=(e.clientX/innerWidth-.5)*14,y=(e.clientY/innerHeight-.5)*10;document.querySelector(".fl").style.translate=`${-x}px ${-y}px`});
// petals + sparkles
const cv=$("fall"),cx=cv.getContext("2d");let W,H,P=[];const cols=["#ff8a3d","#f3b4ff","#ffc94d","#e0556f","#ffffff"];
const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener("resize",rs);
for(let i=0;i<(innerWidth<600?22:40);i++)P.push({x:Math.random()*W,y:Math.random()*H,s:3+Math.random()*7,v:.4+Math.random()*.8,r:Math.random()*6,w:Math.random()*6,c:cols[i%5],t:i%4===0});
function draw(){cx.clearRect(0,0,W,H);for(const p of P){p.y+=p.v;p.r+=.02;p.x+=Math.sin(p.y/55+p.w)*.6;if(p.y>H+10){p.y=-10;p.x=Math.random()*W}cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.globalAlpha=p.t?.5+Math.sin(p.y/20)*.4:.75;cx.beginPath();if(p.t){cx.moveTo(0,-p.s);cx.lineTo(p.s*.25,-p.s*.25);cx.lineTo(p.s,0);cx.lineTo(p.s*.25,p.s*.25);cx.lineTo(0,p.s);cx.lineTo(-p.s*.25,p.s*.25);cx.lineTo(-p.s,0);cx.lineTo(-p.s*.25,-p.s*.25)}else cx.ellipse(0,0,p.s,p.s/2.1,0,0,6.3);cx.fill();cx.restore()}if(!RM&&!document.hidden)requestAnimationFrame(draw)}
draw();document.addEventListener("visibilitychange",()=>!document.hidden&&!RM&&draw());
// music + open
const aud=$("aud"),mus=$("mus");aud.src=C.music;aud.volume=.5;
function music(on){if(on)aud.play().then(()=>{mus.classList.add("on");T("musI","❚❚")}).catch(()=>{});else{aud.pause();mus.classList.remove("on");T("musI","▷")}mus.setAttribute("aria-pressed",on);T("musT",on?"Music On":"Music Off")}
mus.onclick=()=>music(aud.paused);
$("openBtn").onclick=()=>{$("book").classList.add("open");music(true);setTimeout(leader,1500)};
function leader(){const l=$("leader");l.hidden=false;let n=3;const dt=RM?250:650,s=()=>{T("ldN",n);l.classList.remove("pulse");void l.offsetWidth;l.classList.add("pulse");if(n-->1)setTimeout(s,dt);else setTimeout(go,dt)};s()}
function go(){$("main").hidden=false;mus.hidden=false;$("cover").remove();scrollTo(0,0);const l=$("leader");l.classList.add("out");setTimeout(()=>l.remove(),800);io();type();req();if(!RM){adv();window.__startAuto()}}
function io(){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");leak();o.unobserve(e.target);if(e.target.classList.contains("mp"))$("map").src="https://www.google.com/maps?q="+encodeURIComponent(C.venueQuery)+"&output=embed"}}),{threshold:.12});document.querySelectorAll(".sc").forEach(e=>o.observe(e))}
function type(){const t=C.letterTitle,e=$("lTitle");T("lBody",C.letter);if(RM){e.textContent=t;return}let i=0;(function s(){e.textContent=t.slice(0,++i)+(i<t.length?"|":"");if(i<t.length)setTimeout(s,55)})()}
const leak=()=>{if(RM)return;const l=$("leak");l.classList.remove("go");void l.offsetWidth;l.classList.add("go")};
function adv(){const im=$("hImg"),n=C.photos.length;let k=0;setInterval(()=>{if(document.hidden||scrollY>innerHeight)return;im.classList.add("adv");setTimeout(()=>{k=(k+1)%n;im.src=C.photos[k].src},430);setTimeout(()=>im.classList.remove("adv"),950)},3800)}

// tự cuộn như cuộn phim
const ab=$("auto");let auto=false,pos=0,lt=0;
function stepA(t){if(!auto)return;const dt=Math.min(50,t-lt);lt=t;if(L.hidden){const r=reel.getBoundingClientRect(),inR=r.top<=0&&r.bottom>innerHeight;pos+=(inR?75:95)*dt/1000;scrollTo({top:pos,behavior:"instant"});if(pos>=document.documentElement.scrollHeight-innerHeight-2){stopA();ab.hidden=true;return}}requestAnimationFrame(stepA)}
function startA(){if(RM)return;auto=true;pos=scrollY;lt=performance.now();ab.textContent="⏸ Dừng cuộn";requestAnimationFrame(stepA)}
function stopA(){auto=false;ab.textContent="▶ Tự cuộn tiếp"}
ab.onclick=()=>auto?stopA():startA();
["wheel","touchstart","keydown"].forEach(ev=>addEventListener(ev,e=>{if(auto&&!(e.target.closest&&e.target.closest(".auto,.mus")))stopA()},{passive:true}));
window.__startAuto=()=>{if(RM)return;ab.hidden=false;setTimeout(startA,3200)};
// countdown
const tg=d.getTime(),pv={};function cd(){const x=Math.max(0,tg-Date.now()),v={D:Math.floor(x/864e5),H:Math.floor(x/36e5)%24,M:Math.floor(x/6e4)%60,S:Math.floor(x/1e3)%60};for(const k in v)if(pv[k]!==v[k]){const e=$("cd"+k);e.textContent=String(v[k]).padStart(2,"0");e.classList.remove("tick");void e.offsetWidth;e.classList.add("tick");pv[k]=v[k]}}cd();setInterval(cd,1000);
// forms — không giả vờ lưu dữ liệu
async function send(subject,name,text,m,form){
if(C.api){m.textContent="Đang gửi...";try{const r=await fetch(C.api,{method:"POST",body:JSON.stringify({type:subject,name,text})});const d=await r.json();if(d.ok){m.textContent="Đã gửi! Cảm ơn bạn nhé.";form.reset()}else m.textContent="Chưa gửi được, bạn thử lại sau nhé."}catch{m.textContent="Chưa chắc đã gửi được (lỗi mạng). Bạn thử lại sau nhé."}return}
if(C.wishEmail){location.href=`mailto:${C.wishEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(name+": "+text)}`;m.textContent="Đã mở email với nội dung của bạn. Bấm Gửi trong email để hoàn tất nhé.";return}
try{await navigator.clipboard.writeText(`${subject} — ${name}: ${text}`);m.textContent="Trang chưa kết nối nơi nhận nên chưa gửi đi. Nội dung đã được sao chép, bạn dán gửi qua Zalo/Messenger nhé."}catch{m.textContent="Trang chưa kết nối nơi nhận. Bạn hãy tự sao chép nội dung và gửi trực tiếp nhé."}}
$("rsvp").onsubmit=e=>{e.preventDefault();const a=document.querySelector("[name=at]:checked").value;send("RSVP lễ tốt nghiệp",$("rName").value.trim(),`${a}, ${$("rNum").value} người`,$("rMsg"),e.target)};
$("wish").onsubmit=e=>{e.preventDefault();send("Lời lưu bút",$("wName").value.trim(),$("wText").value.trim(),$("wMsg"),e.target)};
})();
