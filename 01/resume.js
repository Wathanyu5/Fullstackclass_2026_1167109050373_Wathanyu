function toggleTheme() {
    var isDark = document.body.classList.toggle("dark");
    document.getElementById("themeBtn").innerText = isDark ? "โหมดสว่าง" : "โหมดมืด";
    try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (e) { }
}

function animateSkills() {
    var bars = document.querySelectorAll(".bar-fill");
    for (var i = 0; i < bars.length; i++) {
        bars[i].style.width = bars[i].getAttribute("data-level") + "%";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    try {
        if (localStorage.getItem("theme") === "dark") {
            document.body.classList.add("dark");
            document.getElementById("themeBtn").innerText = "โหมดสว่าง";
        }
    } catch (e) { }

    document.getElementById("themeBtn").addEventListener("click", toggleTheme);

    animateSkills();
});
