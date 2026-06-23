// ===============================
// TRANSLATE TEXT
// ===============================
async function translateText() {

    const inputText = document.getElementById("inputText").value.trim();
    const sourceLang = document.getElementById("sourceLang").value;
    const targetLang = document.getElementById("targetLang").value;
    const outputText = document.getElementById("outputText");

    if (inputText === "") {
        alert("Please enter text to translate.");
        return;
    }

    outputText.value = "Translating...";

    try {

        const url =
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${sourceLang}|${targetLang}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        console.log("Translation Data:", data);

        outputText.value =
            data.responseData.translatedText;

    }
    catch (error) {

        console.error("Translation Error:", error);

        outputText.value = "Translation failed.";

        alert("Translation Error: " + error.message);
    }
}

// ===============================
// COPY TEXT
// ===============================
function copyText() {

    const text =
        document.getElementById("outputText").value;

    if (text.trim() === "") {
        alert("Nothing to copy.");
        return;
    }

    navigator.clipboard.writeText(text)
        .then(() => {
            alert("Copied Successfully!");
        })
        .catch(error => {
            console.error(error);
            alert("Copy failed.");
        });
}

// ===============================
// TEXT TO SPEECH
// ===============================
function speakText() {

    const text =
        document.getElementById("outputText").value;

    if (text.trim() === "") {
        alert("No translated text available.");
        return;
    }

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
}

// ===============================
// CLEAR FIELDS
// ===============================
function clearFields() {

    document.getElementById("inputText").value = "";
    document.getElementById("outputText").value = "";
}

// ===============================
// SWAP LANGUAGES
// ===============================
function swapLanguages() {

    const source =
        document.getElementById("sourceLang");

    const target =
        document.getElementById("targetLang");

    const temp = source.value;

    source.value = target.value;
    target.value = temp;
}

// ===============================
// ENTER KEY SUPPORT
// ===============================
document.addEventListener("DOMContentLoaded", () => {

    const input =
        document.getElementById("inputText");

    input.addEventListener("keydown", function(event) {

        if (event.key === "Enter" && !event.shiftKey) {

            event.preventDefault();

            translateText();
        }
    });
});











