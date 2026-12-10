
window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.borderBottom = "2px solid #38bdf8";
    } else {
        header.style.borderBottom = "none";
    }

});
