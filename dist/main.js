// 写真をタップで拡大
const lb = document.querySelector(".lightbox");
document.querySelectorAll("main img, .access-photos img").forEach(img => img.addEventListener("click", () => {
  lb.querySelector("img").src = img.src; lb.querySelector("p").textContent = img.alt; lb.hidden = false;
}));
lb.addEventListener("click", e => { if (e.target !== lb.querySelector("img")) lb.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });
