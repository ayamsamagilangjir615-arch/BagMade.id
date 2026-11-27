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
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const errLoginEmail = document.getElementById("errLoginEmail");
    const errLoginPassword = document.getElementById("errLoginPassword");
    const showPasswordCheckbox = document.getElementById("showPassword");
    const loginForm = document.getElementById("loginForm");
    const loginSuccessModal = document.getElementById("loginSuccessModal");
    const btnGoHomePage = document.getElementById("btnGoHomePage");

    function validateLoginEmail(rawVal, liveOnly = false) {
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
        return "";
    }

    function validateLoginPassword(rawVal, liveOnly = false) {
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
        return "";
    }

    function updateFormErrorClass() {
        const anyErr = Boolean(
            (errLoginEmail && errLoginEmail.textContent) ||
            (errLoginPassword && errLoginPassword.textContent)
        );
        loginForm.classList.toggle("has-error", anyErr);
    }

    function clearErrors() {
        if (errLoginEmail) errLoginEmail.textContent = "";
        if (errLoginPassword) errLoginPassword.textContent = "";
        loginForm.classList.remove("has-error");
    }

    function resetFormState() {
        loginForm.reset();
        clearErrors();
        showPasswordCheckbox.checked = false;
        passwordInput.type = "password";
        if (loginSuccessModal) {
            loginSuccessModal.classList.remove("show");
        }
    }

    window.addEventListener("pageshow", resetFormState);

    emailInput.addEventListener("input", function () {
        if (errLoginEmail) {
            errLoginEmail.textContent = validateLoginEmail(this.value, true);
        }
        if (errLoginPassword && errLoginPassword.textContent === "Data akun tidak valid!") {
            errLoginPassword.textContent = "";
        }
        updateFormErrorClass();
    });

    passwordInput.addEventListener("input", function () {
        if (errLoginPassword) {
            errLoginPassword.textContent = validateLoginPassword(this.value, true);
        }
        updateFormErrorClass();
    });

    showPasswordCheckbox.addEventListener("change", function () {
        passwordInput.type = this.checked ? "text" : "password";
    });

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        clearErrors();

        const emailValue = emailInput.value;
        const passwordValue = passwordInput.value;

        const errMail = validateLoginEmail(emailValue, false);
        const errPass = validateLoginPassword(passwordValue, false);

        if (errLoginEmail) errLoginEmail.textContent = errMail;
        if (errLoginPassword) errLoginPassword.textContent = errPass;

        if (errMail || errPass) {
            updateFormErrorClass();
            return;
        }

        const usersDatabase = parseJsonArray(localStorage.getItem("bagmade_users"));
        const matchedAccount = usersDatabase.find(
            (user) => user && user.email && user.email.toLowerCase() === emailValue.toLowerCase() && user.password === passwordValue
        );

        if (matchedAccount) {
            const userCart = Array.isArray(matchedAccount.cart) ? matchedAccount.cart : [];
            const userTransactions = Array.isArray(matchedAccount.transactions) ? matchedAccount.transactions : [];
            const userAddress = (matchedAccount.shippingAddress && typeof matchedAccount.shippingAddress === "object")
                ? matchedAccount.shippingAddress
                : null;
            const userAvatar = (matchedAccount.avatar && String(matchedAccount.avatar).trim())
                ? String(matchedAccount.avatar).trim()
                : DEFAULT_AVATAR;

            const activeAccount = {
                username: matchedAccount.username || matchedAccount.name || "",
                name: matchedAccount.name || matchedAccount.username || "",
                email: matchedAccount.email,
                password: matchedAccount.password,
                phone: matchedAccount.phone || "",
                gender: matchedAccount.gender || "Laki-Laki",
                birthDate: matchedAccount.birthDate || "",
                authProvider: matchedAccount.authProvider || "local",
                avatar: userAvatar,
                cart: userCart,
                transactions: userTransactions,
                shippingAddress: userAddress
            };

            localStorage.setItem("bagmade_active_user", JSON.stringify(activeAccount));
            localStorage.setItem("bagmade_cart", JSON.stringify(userCart));
            localStorage.setItem("bagmade_transactions", JSON.stringify(userTransactions));
            if (userAddress) {
                localStorage.setItem("bagmade_shipping_address", JSON.stringify(userAddress));
            } else {
                localStorage.removeItem("bagmade_shipping_address");
            }
            localStorage.removeItem("bagmade_checkout_items");

            resetFormState();
            if (document.activeElement && typeof document.activeElement.blur === "function") {
                document.activeElement.blur();
            }
            loginSuccessModal.classList.add("show");
        } else {
            if (errLoginPassword) {
                errLoginPassword.textContent = "Data akun tidak valid!";
            }
            updateFormErrorClass();
        }
    });

    if (btnGoHomePage) {
        btnGoHomePage.addEventListener("click", function () {
            window.location.href = "Beranda.html";
        });
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !e.repeat && loginSuccessModal && loginSuccessModal.classList.contains("show")) {
            e.preventDefault();
            if (btnGoHomePage) {
                btnGoHomePage.click();
            }
        }
    });
});