/* STAR */
for(let i=0;i<100;i++){
  const star=document.createElement("div");
  star.className="star";
  const size=Math.random()*4+3;
  star.style.width=size+"px";
  star.style.height=size+"px";
  star.style.left=Math.random()*window.innerWidth+"px";
  star.style.top=Math.random()*window.innerHeight+"px";
  star.style.animationDuration=(2+Math.random()*2)+"s";
  document.body.appendChild(star);
}

/* TITLE */
const title="🎮   Jejak   Iman   Mus'ab   bin Umair   ";
const waveTitle=document.getElementById("waveTitle");
title.split("").forEach((c,i)=>{
  const span=document.createElement("span");
  span.innerText=c===" "?"\u00A0":c;
  span.style.animationDelay=(i*0.1)+"s";
  waveTitle.appendChild(span);
});

/* GAME VARIABLE */
let score=0;
let ammo=20;
let targets=[];
let mouseX=window.innerWidth/2;
let mouseY=0;
let speedMultiplier=1;

const shooter=document.getElementById("shooter");
const gameArea=document.getElementById("gameArea");
const scoreBoard=document.getElementById("scoreBoard");
const ammoBoard=document.getElementById("ammoBoard");
const infoBox=document.getElementById("infoBox");
const hitSound=document.getElementById("hitSound");
const mainLagiBtn=document.getElementById("mainLagiBtn");

const infos=[
  "Pemuda bangsawan Quraisy yang meninggalkan kemewahan demi iman.",
  "Belajar Islam secara diam-diam di Rumah Al-Arqam.",
  "Diutus Rasulullah ﷺ sebagai dai pertama ke Madinah.",
  "Membantu banyak kaum Anshar memeluk Islam.",
  "Syahid di Perang Uhud dengan membawa panji Islam.",
  "Contoh pengorbanan untuk keimanan tanpa pamrih.",
  "Berani menghadapi penentangan keluarga Quraisy.",
  "Teladan iman mengalahkan kemewahan dunia.",
  "Kehidupan singkat penuh pengorbanan.",
  "Kesetiaan kepada Allah lebih berharga daripada harta."
];

/* START GAME */
function startGame(speed){
  speedMultiplier=speed;
  document.getElementById("startScreen").style.display="none";
  document.getElementById("gameWrapper").style.display="block";
  spawnAllTargets();
}

/* SPAWN TARGET */
function spawnAllTargets(){
  for(let i=0;i<10;i++){
    const t=document.createElement("div");
    t.className="target";
    t.style.top=Math.random()*300+"px";
    t.style.left=Math.random()*(window.innerWidth-50)+"px";
    t.dataset.speed=(Math.random()*1.5+0.5)*speedMultiplier;
    t.dataset.direction=Math.random()>0.5?"right":"left";
    t.dataset.info=infos[i];
    gameArea.appendChild(t);
    targets.push(t);
  }
  moveTargets();
}

/* MOVE TARGET */
function moveTargets(){
  targets.forEach(t=>{
    let left=parseFloat(t.style.left);
    let sp=parseFloat(t.dataset.speed);
    if(t.dataset.direction==="right"){
      left+=sp;
      if(left>window.innerWidth-50)t.dataset.direction="left";
    }else{
      left-=sp;
      if(left<0)t.dataset.direction="right";
    }
    t.style.left=left+"px";
  });
  if(targets.length>0)requestAnimationFrame(moveTargets);
}

/* SHOOT */
document.addEventListener("mousemove", e=>{
  mouseX=e.clientX;
  shooter.style.left=(mouseX-shooter.offsetWidth/2)+"px";
});

document.addEventListener("click",shoot);

function shoot(){
  if(ammo<=0)return;
  ammo--;
  ammoBoard.innerText="Peluru: "+ammo;

  const bullet=document.createElement("div");
  bullet.className="bullet";

  const rect=shooter.getBoundingClientRect();
  let startX=rect.left+rect.width/2;
  let startY=rect.top;

  bullet.style.left=startX+"px";
  bullet.style.top=startY+"px";
  gameArea.appendChild(bullet);

  let dx=mouseX-startX;
  let dy=-1;
  const speed=8;

  const interval=setInterval(()=>{
    startY+=dy*speed;
    bullet.style.top=startY+"px";

    if(startY<0){
      bullet.remove(); clearInterval(interval);
      return;
    }

    targets.forEach((t,index)=>{
      const tRect=t.getBoundingClientRect();
      const bRect=bullet.getBoundingClientRect();
      if(!(bRect.right<tRect.left||bRect.left>tRect.right||bRect.bottom<tRect.top||bRect.top>tRect.bottom)){
        hitSound.play();
        infoBox.innerText=t.dataset.info;
        infoBox.style.display="block";
        setTimeout(()=>infoBox.style.display="none",3000);

        t.remove(); bullet.remove();
        targets.splice(index,1);
        score+=10;
        scoreBoard.innerText="Score: "+score;
        clearInterval(interval);
      }
    });
  },20);
}
