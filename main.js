/* MOBILE MENU */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.onclick = () => {
  nav.classList.toggle("active");
};

/* AUTO CLOSE MENU */
document.querySelectorAll("#nav a").forEach(link => {
  link.onclick = () => nav.classList.remove("active");
});

/* SCROLL REVEAL */
const reveals = document.querySelectorAll("section, .service-box div, .gallery img");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.2 });

reveals.forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});

/* PORTFOLIO LIGHTBOX */
document.querySelectorAll(".gallery img").forEach(img => {
  img.onclick = () => {
    const box = document.createElement("div");
    box.style.position = "fixed";
    box.style.top = 0;
    box.style.left = 0;
    box.style.width = "100%";
    box.style.height = "100%";
    box.style.background = "rgba(0,0,0,0.9)";
    box.style.display = "flex";
    box.style.alignItems = "center";
    box.style.justifyContent = "center";
    box.style.zIndex = "9999";

    const bigImg = document.createElement("img");
    bigImg.src = img.src;
    bigImg.style.maxWidth = "90%";
    bigImg.style.borderRadius = "20px";

    box.appendChild(bigImg);
    document.body.appendChild(box);

    box.onclick = () => box.remove();
  };
});
