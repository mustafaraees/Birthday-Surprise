function showSurprise() {

    const surprise = document.querySelector(".surprise");

    if (surprise.style.display === "block") {
        surprise.style.display = "none";
    } else {
        surprise.style.display = "block";
    }

}


// Birthday Countdown

const birthday = new Date("October 3, 2026 00:00:00").getTime();

setInterval(function () {

    const now = new Date().getTime();
    const distance = birthday - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("timer").innerHTML =
        days + " Days " +
        hours + " Hours " +
        minutes + " Minutes " +
        seconds + " Seconds";

}, 1000);


// Scroll Animation

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});


// Music

function playMusic() {
    const music = document.getElementById("bgMusic");
    music.play();
}// Typewriter Effect

const text = "Happy Birthday, My Love ❤️";

let index = 0;

function typeWriter() {

    if (index < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter, 120);

    }

}

typeWriter();

function startSurprise() {

    document.getElementById("welcomeScreen").style.display = "none";

    playMusic();

}

const galleryImages = document.querySelectorAll(".photos img");

galleryImages.forEach(img => {

    img.addEventListener("click", function(){

        document.getElementById("imageViewer").style.display = "flex";
        document.getElementById("fullImage").src = this.src;

    });

});

function closeImage(){

    document.getElementById("imageViewer").style.display = "none";

}

const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const pieces = [];

for(let i=0;i<120;i++){
    pieces.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        r:Math.random()*6+3,
        d:Math.random()*120
    });
}

function drawConfetti(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    pieces.forEach(p=>{

        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle=`hsl(${Math.random()*360},100%,60%)`;
        ctx.fill();

        p.y+=2;
        if(p.y>canvas.height){
            p.y=-10;
            p.x=Math.random()*canvas.width;
        }

    });

    requestAnimationFrame(drawConfetti);

}

drawConfetti();