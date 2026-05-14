/* PLAY SONG */

functionplaySong()
{


    (document.getElementById("song")).play();

alert("🎵 Our Love Song Playing 💖");

}
functionstartLove()
{

document.getElementById("song").play();

alert("🎂 Happy Birthday My Pondatti ❤️");

}
/* LOVE ANSWERS */

functionshowAnswer(answer)
{

alert("💙 " + answer + " 💙");

}

/* YES BUTTON */

function yesLove(){

alert("🥺❤️ Awwwwwww I Love You Forever My Pondatti 💍💖");

createHearts();

}

/* MOVING NO BUTTON */

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {

const x = Math.floor(Math.random() * 250);

const y = Math.floor(Math.random() * 150);

noBtn.style.left = x + "px";

noBtn.style.top = y + "px";

});

/* CAKE CUTTING */

function cutCake(){

alert("🎂 HAPPY BIRTHDAY MY PONDATTI 🍰💖");

confettiEffect();

}

/* HEART EFFECT */

function createHearts(){

for(let i = 0; i < 30; i++){

const heart = document.createElement("div");

heart.innerHTML = "💙";

heart.style.position = "fixed";

heart.style.left = Math.random() * 100 + "vw";

heart.style.top = "100vh";

heart.style.fontSize = "25px";

heart.style.zIndex = "999";

heart.style.animation = "float 5s linear forwards";

document.body.appendChild(heart);

setTimeout(() => {

heart.remove();

},5000);

}

}

/* CONFETTI EFFECT */

function confettiEffect(){

for(let i = 0; i < 80; i++){

const confetti = document.createElement("div");

confetti.innerHTML = "🎉";

confetti.style.position = "fixed";

confetti.style.left = Math.random() * 100 + "vw";

confetti.style.top = "-20px";

confetti.style.fontSize = "25px";

confetti.style.animation = "fall 4s linear forwards";

document.body.appendChild(confetti);

setTimeout(() => {

confetti.remove();

},4000);

}

}

/* FALL ANIMATION */

conststyle = document.createElement('style');

style.innerHTML = `

@keyframes fall{

0%{
transform:translateY(0) rotate(0deg);
opacity:1;
}

100%{
transform:translateY(100vh) rotate(360deg);
opacity:0;
}

}

`;

document.head.appendChild(style);

/* AUTO FLOATING HEARTS */

setInterval(() => {

constheart = document.createElement("div");

heart.innerHTML = "💖";

heart.style.position = "fixed";

heart.style.left = Math.random() * 100 + "vw";

heart.style.bottom = "-20px";

heart.style.fontSize = "24px";

heart.style.animation = "float 8s linear forwards";

heart.style.zIndex = "-1";

document.body.appendChild(heart);

setTimeout(() => {

heart.remove();

},8000);

},700);

/* SURPRISE POPUP */

setTimeout(() => {

alert("🎂 Happy Birthday My MBBS Queen 👩‍⚕️💙");

},3000);

/* LOVE TIMER */

functionupdateLoveTime()
{

conststartDate = new Date("2023-07-17T00:00:00");

constnow = new Date();

constdiff = now - startDate;

constdays = Math.floor(diff / (1000 * 60 * 60 * 24));

consthours = Math.floor((diff / (1000 * 60 * 60)) % 24);

constminutes = Math.floor((diff / (1000 * 60)) % 60);

constseconds = Math.floor((diff / 1000) % 60);

consttimer = document.getElementById("loveTimer");

if(timer){

timer.innerHTML = `
💙 ${days} Days 
${hours} Hours 
${minutes} Minutes 
${seconds} Seconds
`;

}

}

setInterval(updateLoveTime,1000);
functionplaySong()

constsong = document.getElementById("song");

song.play();

/* VIDEO */

const video = document.getElementById("loveVideo");

/* SONG */

const song = document.getElementById("song");

/* PLAY VIDEO */

function playVideo(){

video.play();

}

/* PAUSE VIDEO */

function pauseVideo(){

video.pause();

}

/* PLAY SONG + VIDEO */

function startLove(){

video.play();

song.play();

alert("💖 Happy Birthday My Pondatti 💙");

}

/* LOOP */

video.loop = true;

