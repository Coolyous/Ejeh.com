const navbarToggle = document.querySelector('.navbar-toggle');
const mobileMenu = document.querySelector('.mobile-menu');


navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

const main = document.getElementById("mainImg");
    if(main) {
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

document.addEventListener("keydown", function(event){
    if (event.key == "ArrowRight" || event.key == "d") {
        document.getElementById("nextBtn").click();
    }
});

document.addEventListener("keydown", function(event){
    if (event.key == "ArrowLeft" || event.key == "a") {
        document.getElementById("prevBtn").click();
    }
});
    }


// بخش نماینده ها
// بخش نماینده ها
const provinceSelect = document.getElementById("province");

if (provinceSelect) {
    const provinces = ["آذربایجان شرقی","آذربایجان غربی","اردبیل","اصفهان","البرز","ایلام","بوشهر","تهران",
        "چهارمحال و بختیاری","خراسان جنوبی","خراسان رضوی","خراسان شمالی","خوزستان","زنجان","سمنان",
        "سیستان و بلوچستان","فارس","قزوین","قم","کردستان","کرمان","کرمانشاه","کهگیلویه و بویراحمد",
        "گلستان","گیلان","لرستان","مازندران","مرکزی","هرمزگان","همدان","یزد"];

    const agents = [
        {name: "خانم حسنیان", province: "گلستان", city: "گرگان", address: "خیابان جمهوری جنب هتل طهماسبی", phone: "09363018550"},
        {name: "خانم گریوانی", province: "گلستان", city: "گرگان", address: "بلوار گلشهر بین گلشهر 7 و 9", phone: "09113709296"},
        {name: "آقای قدس مفیدی", province: "گلستان", city: "گرگان", address: "ویلاشهر بین ویلای 9 و 11", phone: "09363018550"},
        {name: "آقای قدس مفیدی", province: "گلستان", city: "گرگان", address: "بلوار صیاد شیرازی، نبش صیاد 34", phone: "09363018550"},
        {name: "خانم حسینیه", province: "گلستان", city: "گرگان", address: "بعد از کاشانی، بین کاشانی 14 و 16", phone: "09194164627"},
        {name: "خانم سارلی نیازی", province: "گلستان", city: "گرگان", address: " خیابان بهشتی رو به روی بیمارستان بهشت 17", phone: "09113707008"},
        {name: "خانم کیا قادی", province: "مازندران", city: "آمل", address: "خیابان طالب آملی بلوار طبرسی، بین امین 15 و17", phone: "09112201526"},
    ];

    const searchInput = document.getElementById("search");
    const list = document.getElementById("list");
    const count = document.getElementById("count");

    provinces.forEach(function (p) {
        provinceSelect.add(new Option(p, p));
    });

    function fix(text) {
        return text.replace(/ي/g, "ی").replace(/ك/g, "ک").trim();
    }

    function show() {
        const word = fix(searchInput.value);
        const selected = provinceSelect.value;

        const result = agents.filter(function (a) {
            const sameProvince = selected === "" || a.province === selected;
            const hasWord = fix(a.name + " " + a.city + " " + a.province + " " + a.address).includes(word);
            return sameProvince && hasWord;
        });

        list.innerHTML = result.map(function (a) {
            return `
                <div class="card-province">
                    <h2>${a.name}</h2>
                    <p>${a.province}، ${a.city}، ${a.address}</p>
                    <p>تلفن: <a href="tel:${a.phone}" dir="ltr">${a.phone}</a></p>
                </div>`;
        }).join("");

        count.textContent = result.length
            ? "تعداد نماینده ها: " + result.length.toLocaleString("fa-IR")
            : "نماینده ای پیدا نشد. استان یا عبارت دیگه ای را امتحان کنید";
    }

    searchInput.addEventListener("input", show);
    provinceSelect.addEventListener("change", show);

    show();
}