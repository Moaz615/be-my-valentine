const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const title = document.getElementById("title");
const text = document.getElementById("text");
const gif = document.getElementById("gif");
const btnContainer = document.getElementById("btn-container");

function moveNoButton() {
    const margin = 20; 
    const btnRect = noBtn.getBoundingClientRect();

    const windowW = window.innerWidth;
    const windowH = window.innerHeight;

    const maxX = windowW - btnRect.width - margin;
    const maxY = windowH - btnRect.height - margin;

    const safeMaxX = Math.max(margin, maxX);
    const safeMaxY = Math.max(margin, maxY);

    const randomX = Math.floor(Math.random() * (safeMaxX - margin)) + margin;
    const randomY = Math.floor(Math.random() * (safeMaxY - margin)) + margin;
    if (noBtn.parentElement !== document.body) {
        document.body.appendChild(noBtn);
    }
    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
});

yesBtn.addEventListener("click", () => {
    title.innerText = "You just made me the happiest person ❤️";
    text.innerText = "I promise to make this Valentine unforgettable.";
    gif.src = "https://media.giphy.com/media/l4FGpP4lxGGgK5CBW/giphy.gif";
    btnContainer.style.display = "none";
    noBtn.style.display = "none";
    setInterval(createHeart, 200);
});

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}