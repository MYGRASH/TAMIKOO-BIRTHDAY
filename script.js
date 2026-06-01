//
// SCROLL TO LETTER
//

function scrollToLetter() {
    document.getElementById("letter-section")
        .scrollIntoView({
            behavior: "smooth"
        });
}

//
// TYPEWRITER LETTER
//

const message = `Dear Tamikoo ❤️

Happy Birthday!

Aaj ka din bahut special hai, kyunki aaj us insaan ka birthday hai jo meri life mein ek special place rakhta hai.

Shayad main hamesha perfect words nahi dhoondh pata, lekin itna zaroor keh sakta hoon ki tumhari presence meri life ko better banati hai.

Thank you for all the memories, all the smiles, aur un sab moments ke liye jo humne share kiye hain.

Aaj tumhare birthday par meri dua hai ki tum hamesha khush raho, healthy raho, aur jo bhi sapne tum dekho wo poore ho.

Keep smiling, keep shining, and keep being the amazing person you are.

Happy Birthday once again, Tamikoo ❤️

— Gautam ❤️`;

let i = 0;

function typeWriter() {

    const target =
        document.getElementById("typed-text");

    if (i < message.length) {

        target.innerHTML +=
            message.charAt(i);

        i++;

        setTimeout(typeWriter, 35);
    }
}

window.addEventListener("load", () => {
    setTimeout(typeWriter, 1000);
});

//
// FLOATING HEARTS
//

const heartContainer =
    document.getElementById("hearts-container");

function createHeart() {

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "%";

    // Bigger Hearts
    heart.style.fontSize =
        Math.random() * 30 + 25 + "px";

    // Different Speeds
    heart.style.animationDuration =
        Math.random() * 4 + 5 + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

// More Hearts
setInterval(createHeart, 180);


//
// LIGHTBOX
//

function openLightbox(src) {

    document.getElementById("lightbox")
        .style.display = "flex";

    document.getElementById("lightbox-img")
        .src = src;
}

function closeLightbox() {

    document.getElementById("lightbox")
        .style.display = "none";
}

//
// SURPRISE SCREEN
//

function showSurprise() {

    document.getElementById("surprise-screen")
        .style.display = "flex";

    launchConfetti();
}

//
// CONFETTI
//

function launchConfetti() {

    for (let i = 0; i < 150; i++) {

        let confetti =
            document.createElement("div");

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.width = "8px";

        confetti.style.height = "16px";

        confetti.style.background =
            randomColor();

        confetti.style.zIndex = "10000";

        confetti.style.opacity = "1";

        confetti.style.borderRadius = "2px";

        document.body.appendChild(confetti);

        let duration =
            Math.random() * 3000 + 2500;

        confetti.animate([
            {
                transform:
                "translateY(0px) rotate(0deg)"
            },
            {
                transform:
                `translateY(${window.innerHeight + 100}px)
                rotate(${Math.random()*720}deg)`
            }
        ], {
            duration: duration,
            easing: "linear"
        });

        setTimeout(() => {
            confetti.remove();
        }, duration);
    }
}

function randomColor() {

    const colors = [
        "#ff4d6d",
        "#ff758f",
        "#ffd166",
        "#ffffff",
        "#ff99c8",
        "#ffc6ff"
    ];

    return colors[
        Math.floor(
            Math.random() * colors.length
        )
    ];
}