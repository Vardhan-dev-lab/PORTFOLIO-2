/* ================= REVEAL ANIMATION ================= */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

/* ================= HAMBURGER MENU ================= */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

/* ================= EMAIL + GOOGLE SHEETS ================= */
(function() {
    emailjs.init("r_h-jO_m-y3QHWJ4Z");
})();

function sendEmail(event) {
    event.preventDefault();
    const form = document.getElementById("contact-form");

    /* --- EMAILJS --- */
    emailjs.sendForm("service_tqiuaag", "template_1ksyx4v", form)
        .then(() => console.log("Email Sent"))
        .catch(err => console.log("Email error:", err));

    /* --- GOOGLE SHEETS (Reliable GET method) --- */
    // UPDATE THIS URL with your latest deployment link!
    const scriptURL = "https://script.google.com/macros/s/AKfycbznBd2i33LgBwbxGS_YTG6rawfSMy80f1C7vQqv-Sknd20toiSO59jw24MZXL688vuf/exec"; 

    const name = form.querySelector('[name="name"]').value;
    const email = form.querySelector('[name="email"]').value;
    const message = form.querySelector('[name="message"]').value;

    const finalURL = `${scriptURL}?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&message=${encodeURIComponent(message)}`;

    fetch(finalURL, {
        method: "GET",
        mode: "no-cors"
    })
    .then(() => {
        alert("✅ Message Sent Successfully!");
        form.reset();
    })
    .catch(error => {
        console.error("Sheet Error:", error);
        alert("❌ Sheet error, check console.");
    });
}