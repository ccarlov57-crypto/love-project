// 1. SPIDOMETR ANIMATSIYASI (PRELOADER)
let speed = 0;
const speedNumber = document.getElementById('speed-number');
const needle = document.getElementById('needle');
const preloader = document.getElementById('preloader');
const mainCard = document.getElementById('main-card');

const loadingInterval = setInterval(() => {
    speed += 7;
    if (speed >= 299) {
        speed = 299;
        clearInterval(loadingInterval);
        
        // Spidometr 299 bo'lgach, 0.8 soniyadan keyin asosiy cardni ochadi
        setTimeout(() => {
            preloader.classList.add('hidden');
            mainCard.classList.remove('hidden');
        }, 800);
    }
    
    speedNumber.innerText = speed;
    
    // Strelkani -120deg dan +120deg gacha aylantirish
    let rotateDeg = ((speed / 299) * 240) - 120;
    needle.style.transform = `translate(-50%, -100%) rotate(${rotateDeg}deg)`;
}, 30);


// 2. SAHIFALARNI ALMASHTIRISH VA MUSIQANI CHALISH
function nextStage(nextStageId) {
    // Musiqani ishga tushirish (Birinchi marta tugma bosilganda yangraydi)
    const music = document.getElementById('bg-music');
    if (music && music.paused) {
        music.volume = 0.3; // Ovoz balandligi pastroq (fon uchun mos)
        music.play().catch(error => {
            console.log("Brauzer avtomatik musiqani chekladi, muammo yo'q:", error);
        });
    }

    // Hamma sahifalarni berkitish
    document.querySelectorAll('.stage').forEach(stage => {
        stage.classList.add('hidden');
    });
    
    // Keyingi bosqichni ko'rsatish
    document.getElementById(`stage-${nextStageId}`).classList.remove('hidden');
}


// 3. "YO'Q" TUGMASINI QOCHIRISH
const noBtn = document.getElementById('no-btn');

function moveNoButton() {
    const randomX = Math.floor(Math.random() * 160) - 80;
    const randomY = Math.floor(Math.random() * 160) - 80;
    
    noBtn.style.position = 'relative';
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    noBtn.style.transition = 'transform 0.1s ease-out';
}

// Sichqoncha yaqinlashganda va telefonda bosilganda qochish voqealari
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});