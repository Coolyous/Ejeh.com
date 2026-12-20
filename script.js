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
