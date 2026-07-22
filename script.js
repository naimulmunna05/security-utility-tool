const passwordDisplay = document.getElementById("passwordDisplay");
const strengthDisplay = document.getElementById("strengthDisplay");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const lengthRange = document.getElementById("lengthRange");
const lengthValue = document.getElementById("lengthValue");

const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");

lengthRange.addEventListener("input", (e) => {
    lengthValue.textContent = e.target.value;
});

function generatePassword(length, hasUpper, hasLower, hasNum, hasSym) {
    let chars = "";
    if (hasUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (hasLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (hasNum) chars += "0123456789";
    if (hasSym) chars += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    if (chars === "") return "Select an option!";

    let password = "";
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

function checkStrength(password, length) {
    if (password === "Select an option!") {
        strengthDisplay.textContent = "-";
        strengthDisplay.style.color = "#c9d1d9";
        return;
    }

    let score = 0;
    if (length >= 10) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score >= 3 && length >= 10) {
        strengthDisplay.textContent = "Strong";
        strengthDisplay.style.color = "#3fb950";
    } else if (score >= 2) {
        strengthDisplay.textContent = "Medium";
        strengthDisplay.style.color = "#d29922";
    } else {
        strengthDisplay.textContent = "Weak";
        strengthDisplay.style.color = "#f85149";
    }
}

generateBtn.addEventListener("click", () => {
    const length = parseInt(lengthRange.value);
    const hasUpper = uppercaseEl.checked;
    const hasLower = lowercaseEl.checked;
    const hasNum = numbersEl.checked;
    const hasSym = symbolsEl.checked;

    const newPass = generatePassword(length, hasUpper, hasLower, hasNum, hasSym);
    passwordDisplay.textContent = newPass;
    checkStrength(newPass, length);
});

copyBtn.addEventListener("click", () => {
    const textToCopy = passwordDisplay.textContent;
    if (textToCopy && textToCopy !== "Click Generate" && textToCopy !== "Select an option!") {
        navigator.clipboard.writeText(textToCopy);
        copyBtn.textContent = "✅";
        setTimeout(() => copyBtn.textContent = "📋", 1500);
    }
});
