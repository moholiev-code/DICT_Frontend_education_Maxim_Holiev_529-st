console.log("Сайт кафедри завантажено успішно!");

const form = document.getElementById("admission-form");

if (form) {
    form.onsubmit = function (event) {
        event.preventDefault();
        alert("Демонстраційна форма. Дані не надіслано.");
    };
}