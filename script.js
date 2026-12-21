const navbarToggle = document.querySelector('.navbar-toggle');
const mobileMenu = document.querySelector('.mobile-menu');


navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

const main = document.getElementById("mainImg");
const thumbs = document.querySelectorAll("#thumbs img");

main.src = thumbs[0].src;
thumbs[0].classList.add("active");

thumbs.forEach(function (img) {
    img.addEventListener("click", function(){
        main.src = img.src;
        document.querySelector("#thumbs .active").classList.remove("active");
        img.classList.add("active");
    });
});

const modal = document.getElementById("modal");
const track = document.getElementById("track");

let index = 0;

document.getElementById("openBtn").onclick = function () {
    modal.classList.add("open");
};

document.getElementById("closeBtn").onclick = function () {
    modal.classList.remove("open")
};

function showSlide() {
    track.style.transform = "translateX(" +(-index * 100) +"%)";
}

document.getElementById("nextBtn").onclick = function () {
    index = (index + 1) % track.children.length;
    showSlide();
};

document.getElementById("prevBtn").onclick = function () {
    index = (index - 1 + track.children.length) % track.children.length;
    showSlide();
};