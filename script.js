
const button = document.getElementById("surpriseBtn");

const message = document.getElementById("surpriseMessage");

button.addEventListener("click", function() {

    message.textContent = "Wishing you lots of happiness. Happy Birthday! ❤️";

});
const birthdayName = document.getElementById("birthdayName");

const params = new URLSearchParams(window.location.search);

const personName = params.get("name") || "Friend";

birthdayName.textContent = "Happy Birthday, " + personName + " 🎂";



