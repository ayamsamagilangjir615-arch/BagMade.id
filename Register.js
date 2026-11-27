const DEFAULT_AVATAR = "C:\\Users\\ASUS\\Downloads\\562ebed9cd49b9a09baa35eddfe86b00.jpg";
const EMAIL_REGEX = /^[A-Za-z0-9]+([._-][A-Za-z0-9]+)*@([A-Za-z0-9-]+\.)+(com|id|co\.id|ac\.id|sch\.id|or\.id|my\.id|web\.id|go\.id|net|org|edu)$/i;

function parseJsonArray(raw) {
    if (!raw || typeof raw !== "string") return [];
    const trimmed = raw.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed) ? parsed : [];
    }
    return [];
}

document.addEventListener("DOMContentLoaded", function () {
    const usernameInput = document.getElementById("username");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const errRegUsername = document.getElementById("errRegUsername");
    const errRegEmail = document.getElementById("errRegEmail");
    const errRegPassword = document.getElementById("errRegPassword");
    const showPasswordCheckbox = document.getElementById("showPassword");
    const registerForm = document.getElementById("registerForm");
    const registerSuccessModal = document.getElementById("registerSuccessModal");
    const btnGoLoginPage = document.getElementById("btnGoLoginPage");

    const negativeWords = [
        "bodoh", "goblok", "tolol", "bego", "anjing", "babi",
        "bangsat", "kampret", "kasar", "jahat", "hina", "jelek",
        "sialan", "buruk", "sampah", "negatif"
    ];

    function hasNegativeWord(text) {
        const lowerText = text.toLowerCase();
        const normalizedText = lowerText
            .replace(/0/g, "o")
            .replace(/1/g, "i")
            .replace(/3/g, "e")
            .replace(/4/g, "a")
            .replace(/5/g, "s")
            .replace(/7/g, "t")
            .replace(/8/g, "b");

        return negativeWords.some(
            (word) => lowerText.includes(word) || normalizedText.includes(word)
        );
    }

    function validateUsername(rawVal, liveOnly = false) {
        const val = String(rawVal || "");
        if (val.length === 0) return liveOnly ? "" : "Username wajib diisi";
        if (/\s/.test(val)) return "Username tidak boleh mengandung spasi";
        if (/[A-Z]/.test(val)) return "Username tidak boleh mengandung huruf kapital";
        if (/[^a-z0-9]/.test(val)) return "Username tidak boleh mengandung tanda baca atau tanda hubung";
        if (val.length > 22) return "Username maksimal 22 karakter";
        if (!liveOnly && val.length < 4) return "Username minimal 4 karakter";
        if (!liveOnly && hasNegativeWord(val)) return "Dilarang menggunakan kalimat yang bersifat negatif!";
        return "";
    }

    function validateEmail(rawVal, liveOnly = false, usersDatabase = []) {
        const val = String(rawVal || "");
        if (val.length === 0) return liveOnly ? "" : "Email wajib diisi";
        if (/\s/.test(val)) return "Email tidak boleh mengandung spasi";
        if (/[^A-Za-z0-9@._-]/.test(val)) return "Email hanya boleh mengandung huruf, angka, dan simbol email yang valid";
        const atIndex = val.indexOf("@");
        const localPart = atIndex === -1 ? val : val.slice(0, atIndex);
        if (localPart.length > 111) return "Email maksimal 111 karakter";
        if (liveOnly) return "";
        if (!EMAIL_REGEX.test(val)) return "Format email tidak valid (wajib mengandung @ dan domain seperti .com / .co.id)";
        if (localPart.length < 6) return "Email minimal 6 karakter";
        if (hasNegativeWord(val)) return "Dilarang menggunakan kalimat yang bersifat negatif!";
        const isRegistered = usersDatabase.some(
            (user) => user && user.email && user.email.toLowerCase() === val.toLowerCase()
        );
        if (isRegistered) return "Email telah terdaftar!";
        return "";
    }

    function validatePassword(rawVal, liveOnly = false) {
        const val = String(rawVal || "");
        if (val.length === 0) return liveOnly ? "" : "Password wajib diisi";
        if (/\s/.test(val)) return "Password tidak boleh mengandung spasi";
        if (/[^A-Za-z0-9!@#$_-]/.test(val)) return "Tanda baca hanya dibolehkan !, @, #, $, _, atau -";
        if (val.length > 24) return "Password maksimal 24 karakter";
        if (liveOnly) return "";
        if (val.length < 8) return "Password minimal 8 karakter";
        if (!/[A-Z]/.test(val) || !/[a-z]/.test(val) || !/[0-9]/.test(val)) {
            return "Password wajib gabungan huruf besar, huruf kecil, dan angka";
        }
        if (hasNegativeWord(val)) return "Dilarang menggunakan kalimat yang bersifat negatif!";
        return "";
    }

    function updateFormErrorClass() {
        const anyErr = Boolean(
            errRegUsername.textContent ||
            errRegEmail.textContent ||
            errRegPassword.textContent
        );
        registerForm.classList.toggle("has-error", anyErr);
    }

    function clearErrors() {
        errRegUsername.textContent = "";
        errRegEmail.textContent = "";
        errRegPassword.textContent = "";
        registerForm.classList.remove("has-error");
    }

    function resetFormState() {
        registerForm.reset();
        clearErrors();
        showPasswordCheckbox.checked = false;
        passwordInput.type = "password";
        if (registerSuccessModal) {
            registerSuccessModal.classList.remove("show");
        }
    }

    window.addEventListener("pageshow", resetFormState);

    usernameInput.addEventListener("input", function () {
        errRegUsername.textContent = validateUsername(this.value, true);
        updateFormErrorClass();
    });

    emailInput.addEventListener("input", function () {
        errRegEmail.textContent = validateEmail(this.value, true);
        updateFormErrorClass();
    });

    passwordInput.addEventListener("input", function () {
        errRegPassword.textContent = validatePassword(this.value, true);
        updateFormErrorClass();
    });

    showPasswordCheckbox.addEventListener("change", function () {
        passwordInput.type = this.checked ? "text" : "password";
    });

    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();
        clearErrors();

        const usernameValue = usernameInput.value;
        const emailValue = emailInput.value;
        const passwordValue = passwordInput.value;
        const usersDatabase = parseJsonArray(localStorage.getItem("bagmade_users"));

        const errUser = validateUsername(usernameValue, false);
        const errMail = validateEmail(emailValue, false, usersDatabase);
        const errPass = validatePassword(passwordValue, false);

        errRegUsername.textContent = errUser;
        errRegEmail.textContent = errMail;
        errRegPassword.textContent = errPass;

        if (errUser || errMail || errPass) {
            updateFormErrorClass();
            return;
        }

        const newUserObj = {
            username: usernameValue,
            name: usernameValue,
            email: emailValue,
            password: passwordValue,
            phone: "",
            gender: "Laki-Laki",
            birthDate: "",
            authProvider: "local",
            avatar: DEFAULT_AVATAR,
            cart: [],
            transactions: [],
            shippingAddress: null
        };

        usersDatabase.push(newUserObj);
        localStorage.setItem("bagmade_users", JSON.stringify(usersDatabase));

        resetFormState();
        if (document.activeElement && typeof document.activeElement.blur === "function") {
            document.activeElement.blur();
        }
        registerSuccessModal.classList.add("show");
    });

    if (btnGoLoginPage) {
        btnGoLoginPage.addEventListener("click", function () {
            window.location.href = "Login.html";
        });
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !e.repeat && registerSuccessModal && registerSuccessModal.classList.contains("show")) {
            e.preventDefault();
            if (btnGoLoginPage) {
                btnGoLoginPage.click();
            }
        }
    });
});