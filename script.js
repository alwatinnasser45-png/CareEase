
let fontSize = 18;


// Navigation Between Pages

function showPage(pageId) {

    const pages = document.querySelectorAll("main section");

    pages.forEach(function (page) {

        page.hidden = true;

    });

    const selectedPage = document.getElementById(pageId);

    selectedPage.hidden = false;

    const heading = selectedPage.querySelector("h2");

    heading.setAttribute("tabindex", "-1");

    heading.focus();

    window.scrollTo(0, 0);

}


// Increase Font Size

function increaseFont() {

    if (fontSize < 28) {

        fontSize = fontSize + 2;

        document.documentElement.style.fontSize =
            fontSize + "px";

    }

}


// Decrease Font Size

function decreaseFont() {

    if (fontSize > 16) {

        fontSize = fontSize - 2;

        document.documentElement.style.fontSize =
            fontSize + "px";

    }

}


// High Contrast Mode

function toggleContrast() {

    const enabled =
        document.body.classList.toggle("high-contrast");

    const button =
        document.querySelector('[onclick="toggleContrast()"]');

    button.setAttribute("aria-pressed", enabled);

    button.textContent = enabled
        ? "Normal Contrast"
        : "High Contrast";

}


// Voice Instructions

function voiceHelp() {

    if (!("speechSynthesis" in window)) {

        alert("Voice help is not supported by this browser.");

        return;

    }

    const currentPage =
        document.querySelector("main section:not([hidden])");

    const message = new SpeechSynthesisUtterance(
        currentPage.innerText
    );

    message.lang = "en-US";

    message.rate = 0.85;

    window.speechSynthesis.cancel();

    window.speechSynthesis.speak(message);

}


// Accessibility Labels

document.querySelector('[onclick="increaseFont()"]')
    .setAttribute("aria-label", "Increase font size");

document.querySelector('[onclick="decreaseFont()"]')
    .setAttribute("aria-label", "Decrease font size");

document.querySelector('[onclick="toggleContrast()"]')
    .setAttribute("aria-pressed", "false");

