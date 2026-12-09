/* ====== EDIT HERE ====== */
const CONFIG={
  target:"2026-12-27T00:00:00+07:00", // 00:00 WIB
  spotify:"SPOTIFY_LINK_HERE",        // tempel link lagu Spotify, atau biarkan apa adanya
  captions:["Petualangan dimulai","Jalan-jalan seru","Pose andalan","Mode imut aktif","Seragam pramuka, level up"],
  quiz:[
    {q:"Siapa yang hari ini bertambah umur?",o:["Dapdap","Kucing tetangga","Presiden"],a:0,ok:"Benar! Gampang kan.",no:"Salah… coba cek KTP-mu 😂"},
    {q:"Berapa level yang baru di-unlock?",o:["15","16","99 (cheat)"],a:1,ok:"Level 16 unlocked!",no:"Hitung ulang, bos."},
    {q:"Misi utama di umur baru?",o:["Nonton sampai lupa tidur","Push rank tanpa toxic","Dua-duanya, wajib"],a:2,ok:"Misi diterima. Jangan lupa tidur ya!",no:"Pilihan valid, tapi jawaban resminya: dua-duanya."},
    {q:"Dapat kejutan dari orang misterius, harus apa?",o:["Bilang makasih","Pura-pura nggak tahu","Tebak siapa pengirimnya"],a:0,ok:"Sopan banget. Respect.",no:"Boleh, tapi tetap rahasia 🤫"}
  ],
  letter:`Hey, Dapdap!

Happy birthday to you!

Selamat bertambah usia. Semoga di umur yang baru ini, semua hal baik selalu datang menghampirimu.

Semoga setiap langkah yang kamu lewati menjadi bagian dari perjalanan yang paling menyenangkan untukmu.

Walaupun kita udah nggak ketemu seperti dulu, aku tetap berharap kamu selalu sehat, bahagia, dan dikelilingi orang-orang baik.

Semoga semua hal yang sedang kamu perjuangkan bisa menemukan jalannya sendiri.

I may not always be around, but I genuinely wish you all the best.

Take care, Dapdap. 🤍`
};
/* ======================= */
const $=s=>document.querySelector(s);
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* Ripple */
document.addEventListener("click",e=>{const b=e.target.closest(".btn");if(!b||reduce)return;
 const r=b.getBoundingClientRect(),s=document.createElement("span"),d=Math.max(r.width,r.height);
 s.className="ripple";s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
 b.appendChild(s);setTimeout(()=>s.remove(),600)});

/* Stars */
const sc=$("#stars"),sx=sc.getContext("2d");let stars=[];
function sizeCanvas(c){c.width=innerWidth;c.height=innerHeight}
function initStars(){sizeCanvas(sc);const n=innerWidth<600?45:90;
 stars=Array.from({length:n},()=>({x:Math.random()*sc.width,y:Math.random()*sc.height,r:Math.random()*1.4+.3,v:Math.random()*.25+.05}))}
function drawStars(){sx.clearRect(0,0,sc.width,sc.height);sx.fillStyle="#C7CDD6";
 for(const s of stars){sx.globalAlpha=.4+s.r/3;sx.beginPath();sx.arc(s.x,s.y,s.r,0,6.28);sx.fill();
  if(!reduce){s.y-=s.v;if(s.y<0){s.y=sc.height;s.x=Math.random()*sc.width}}}
 if(!reduce)requestAnimationFrame(drawStars)}
initStars();drawStars();addEventListener("resize",()=>{initStars();if(reduce)drawStars()});

/* Terminal */
const lines=["INITIALIZING SYSTEM...","CONNECTING TO SECRET SERVER...","SEARCHING FOR SPECIAL PERSON...","TARGET FOUND!","","NAME: DAFA NUR ILHAM","CODENAME: DAPDAP","AGE: 16","","A SPECIAL MESSAGE IS WAITING..."];
(async()=>{const t=$("#termText");
 for(const l of lines){for(const ch of l){t.textContent+=ch;if(!reduce)await sleep(22)}t.textContent+="\n";await sleep(reduce?0:280)}
 $("#access").hidden=false;$("#enterBtn").focus()})();
$("#enterBtn").onclick=async()=>{$("#terminal").classList.add("out");$("#main").hidden=false;scrollTo(0,0);
 await sleep(reduce?0:800);$("#terminal").remove();observe();typeLetter();burst(60)};

/* Countdown / date mode */
function tick(){const el=$("#countdown"),diff=new Date(CONFIG.target)-Date.now();
 const end=new Date(CONFIG.target).getTime()+864e5;
 if(diff>0){const d=Math.floor(diff/864e5),h=Math.floor(diff/36e5)%24,m=Math.floor(diff/6e4)%60,s=Math.floor(diff/1e3)%60;
  el.innerHTML=[[d,"HARI"],[h,"JAM"],[m,"MENIT"],[s,"DETIK"]].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}
 else if(Date.now()<end)el.innerHTML='<p class="birthday-msg">🎂 BIRTHDAY MODE: HARI INI HARI SPESIALMU!</p>';
 else el.innerHTML='<p class="birthday-msg">Semoga tahun ke-16 jadi tahun terbaikmu 🤍</p>'}
tick();setInterval(tick,1000);

/* Gallery */
const g=$("#gallery"),lb=$("#lightbox");
CONFIG.captions.forEach((c,i)=>{const b=document.createElement("button");b.className="polaroid";b.style.setProperty("--r",(i%2?2:-2)+"deg");
 const src=`assets/images/photo${i+1}.jpg`;
 b.innerHTML=`<img src="${src}" alt="${c}" loading="lazy"><span>${c}</span>`;
 const img=b.querySelector("img");
 img.onerror=()=>{const p=document.createElement("div");p.className="ph";p.textContent="PHOTO "+(i+1);img.replaceWith(p);b.dataset.empty=1};
 b.onclick=()=>{if(b.dataset.empty)return;lb.querySelector("img").src=src;lb.querySelector("img").alt=c;lb.querySelector("p").textContent=c;lb.hidden=false};
 g.appendChild(b)});
lb.onclick=()=>lb.hidden=true;addEventListener("keydown",e=>{if(e.key==="Escape")lb.hidden=true});

/* Quiz */
let qi=0,score=0;
function showQ(){const box=$("#quizBox"),Q=CONFIG.quiz[qi];
 if(!Q){const win=score>=3;box.innerHTML=`<p><b>CONGRATULATIONS!<br>YOU SURVIVED THE QUIZ.</b></p><p>Skor: ${score}/${CONFIG.quiz.length}. ${win?"Pro player!":"Nggak apa-apa, tetap menang."}</p><button class="btn" id="again">Main lagi</button>`;
  $("#again").onclick=()=>{qi=0;score=0;showQ()};return}
 box.innerHTML=`<p class="label">Pertanyaan ${qi+1}/${CONFIG.quiz.length}</p><p><b>${Q.q}</b></p><div class="opts"></div><p class="fb" aria-live="polite"></p>`;
 Q.o.forEach((t,i)=>{const b=document.createElement("button");b.className="btn";b.textContent=t;
  b.onclick=()=>{box.querySelectorAll(".opts .btn").forEach(x=>x.disabled=true);
   const right=i===Q.a;if(right)score++;box.querySelector(".fb").textContent=right?Q.ok:Q.no;
   setTimeout(()=>{qi++;showQ()},1500)};
  box.querySelector(".opts").appendChild(b)})}
showQ();

/* Letter typing */
let typed=false;
async function typeLetter(){if(typed)return;typed=true;const el=$("#letterText");
 if(reduce){el.textContent=CONFIG.letter;return}
 for(const ch of CONFIG.letter){el.textContent+=ch;await sleep(14)}}

/* Reveal + progress */
function observe(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in")}),{threshold:.15});
 document.querySelectorAll(".reveal").forEach(s=>io.observe(s))}
addEventListener("scroll",()=>{const h=document.documentElement;
 $("#progress").style.width=(scrollY/(h.scrollHeight-innerHeight||1)*100)+"%"},{passive:true});

/* Music */
const audio=$("#audio"),mb=$("#musicBtn");
mb.onclick=async()=>{if(audio.paused){try{await audio.play();mb.textContent="♪ MUSIC ON";mb.setAttribute("aria-pressed","true")}catch(e){mb.textContent="♪ FILE MP3 TIDAK ADA"}}
 else{audio.pause();mb.textContent="♪ MUSIC OFF";mb.setAttribute("aria-pressed","false")}};
(function spotify(){const u=CONFIG.spotify;if(!/open\.spotify\.com\/(track|playlist|album)\//.test(u))return;
 const e=u.replace("open.spotify.com/","open.spotify.com/embed/").split("?")[0];
 const b=$("#spotifyBox");b.innerHTML=`<iframe src="${e}" allow="encrypted-media" loading="lazy" title="Spotify"></iframe>`;b.hidden=false})();

/* Confetti */
const cc=$("#confetti"),cx=cc.getContext("2d");let parts=[],run=false;
function burst(n){if(reduce)return;sizeCanvas(cc);const cols=["#F2F4F7","#C7CDD6","#8b93a1","#fff"];
 for(let i=0;i<n;i++)parts.push({x:innerWidth/2,y:innerHeight/2,vx:(Math.random()-.5)*14,vy:Math.random()*-14-2,s:Math.random()*6+3,c:cols[i%4],l:120});
 if(!run){run=true;loop()}}
function loop(){cx.clearRect(0,0,cc.width,cc.height);
 parts=parts.filter(p=>p.l-->0);for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.35;cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.s,p.s)}
 if(parts.length)requestAnimationFrame(loop);else{run=false;cx.clearRect(0,0,cc.width,cc.height)}}

/* Gift */
$("#giftBtn").onclick=async()=>{const gb=$("#giftBtn");gb.disabled=true;gb.textContent="🎁 ...";
 await sleep(reduce?0:600);gb.textContent="🎉 OPENED!";$("#gift").hidden=false;$("#gift").scrollIntoView({behavior:reduce?"auto":"smooth",block:"center"});burst(160);
 if(audio.paused&&mb.getAttribute("aria-pressed")==="true")audio.play()};
