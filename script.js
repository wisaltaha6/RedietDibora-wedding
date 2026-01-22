const tapScreen = document.getElementById("tapScreen");
const invitation = document.getElementById("invitation");
const music = document.getElementById("weddingMusic");

// MUSIC START LOGIC
let musicStarted = localStorage.getItem("musicStarted") === "true";

// Function to start music safely (mobile-friendly)
function startMusic() {
    if (!musicStarted) {
        // Try to play repeatedly until browser allows
        const playAudio = () => {
            music.play().then(() => {
                musicStarted = true;
                localStorage.setItem("musicStarted", "true");
            }).catch(() => {
                // Retry in 200ms if browser blocks autoplay
                setTimeout(playAudio, 200);
            });
        };
        playAudio();
    }
}

// TAP SCREEN INTERACTION
tapScreen.addEventListener("click", () => {
    startMusic(); // start music immediately
    tapScreen.classList.add("fade-out");
    setTimeout(() => {
        tapScreen.style.display = "none";
        invitation.classList.remove("hidden");
    }, 1000);
});

// Countdown
const weddingTimestamp = new Date("2026-04-25T17:00:00-04:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingTimestamp - now;

    document.getElementById("days").innerText = Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24)));
    document.getElementById("hours").innerText = Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24));
    document.getElementById("minutes").innerText = Math.max(0, Math.floor((distance / (1000 * 60)) % 60));
}, 1000);

// Scroll reveal
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".fade-scroll").forEach(el => observer.observe(el));

// Ensure music continues if user comes back to index.html
document.addEventListener("DOMContentLoaded", () => {
    if (musicStarted) {
        music.play().catch(() => {
            // retry until allowed
            setTimeout(() => music.play().catch(() => {}), 200);
        });
    }
});
