const box = document.querySelectorAll(".box");
const body = document.body;

box.forEach((e) => {
    let boxbg = e.dataset.bg;
    e.style.backgroundColor = boxbg;
    e.addEventListener("click", () => {
        let bg = e.dataset.bg;
        body.style.backgroundColor = bg;
    });
});