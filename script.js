const messages = [
    "Are you sure?",
    "Really sure??",
    "Pakkaaa???",
    "Bangaramm please...",
    "Just think about it 👉👈",
    "Nuv No ante, I will be really sad...",
    "Nen edusthaa 😭",
    "😭😭😭😭😭😭😭😭😭",
    "Pweaseee...",
    "Inkoka sari aalochinchuu🥺👉👈❤️",
    " 🥺🥺🥺🥺🥺🥺🎀 "
];

let messageIndex = 0;
let noClickCount = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');

    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;

    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.4}px`;

    const padding = 20;
    const maxX = window.innerWidth - noButton.offsetWidth - padding;
    const maxY = window.innerHeight - noButton.offsetHeight - padding;

    const x = Math.random() * Math.max(0, maxX);
    const y = Math.random() * Math.max(0, maxY);

    noButton.style.position = "absolute";
    noButton.style.left = `${x}px`;
    noButton.style.top = `${y}px`;

    noClickCount++;

    if (noClickCount >= 12) {
        noButton.style.opacity = "0";
        noButton.style.pointerEvents = "none";
    }
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}