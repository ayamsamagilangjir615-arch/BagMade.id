const DETAIL_PAGE = "Detail.html";
const DEFAULT_AVATAR = "C:\\Users\\ASUS\\Downloads\\562ebed9cd49b9a09baa35eddfe86b00.jpg";

const DEFAULT_PROFILE = {
    username: "finsyaabayuu",
    name: "finsyaabayuu",
    email: "finsyaabayu13@gmail.com",
    password: "Bagmade12345",
    phone: "",
    gender: "Laki-Laki",
    birthDate: "",
    avatar: DEFAULT_AVATAR,
    cart: [],
    transactions: [],
    shippingAddress: null
};

const negativeWords = [
    "bodoh", "goblok", "tolol", "bego", "anjing", "babi",
    "bangsat", "kampret", "kasar", "jahat", "hina", "jelek",
    "sialan", "buruk", "sampah", "negatif"
];

const searchCategories = ["Tas Jinjing", "Tas Selempang", "Tas Tangan", "Tas Rajut"];
const searchSeriesModels = [
    "Unisex Duffle Bag Design", "Classic Leather Edition", "Casual Travel Series",
    "Minimalist Daily Carry", "Vintage Handcrafted", "Urban Signature Style",
    "Premium Eco Canvas", "Modern Chic Collection", "Heritage Woven Edition", "Executive Tote Series"
];
const searchColors = ["Hitam", "Abu-Abu", "Merah", "Cream", "Hijau Tua", "Beige", "Cokelat", "Silver", "Merah Muda", "Navy"];

const catalogPage1Images = {
    prod_1: "C:\\Users\\ASUS\\Downloads\\9d901789c8a42fe64fe6bd0ee1c9b2015c3579dd.jpg",
    prod_2: "C:\\Users\\ASUS\\Downloads\\e02261ffd9ef9a3d79206043d438e41de4479f53.jpg",
    prod_3: "C:\\Users\\ASUS\\Downloads\\7682ef330ba6bad170192e1b9ee98d950f428ba9.png",
    prod_4: "C:\\Users\\ASUS\\Downloads\\854b14146e0dc260fecf8d67496f3182dbfe8224.png",
    prod_5: "C:\\Users\\ASUS\\Downloads\\b5f0b89c72f10973cec5148aa7491ce667807bd4.png",
    prod_6: "C:\\Users\\ASUS\\Downloads\\a3cbb0668ae52afb4b859d8b3e5f7548bf65d424.jpg",
    prod_7: "C:\\Users\\ASUS\\Downloads\\9db8b6d866cb9ef5b50257e7248f7e6176c84523.jpg",
    prod_8: "C:\\Users\\ASUS\\Downloads\\ea200e7ab11ddde807be73153db3200cb854f2e0.png",
    prod_9: "C:\\Users\\ASUS\\Downloads\\c620895470fae447788c225ac1723cc5ade8bb99.jpg",
    prod_10: "C:\\Users\\ASUS\\Downloads\\c620895470fae447788c225ac1723cc5ade8bb99 (2).jpg",
    prod_41: "C:\\Users\\ASUS\\Downloads\\5f3e56c40505ab4212e9a4623278891095d3f43f.png",
    prod_42: "C:\\Users\\ASUS\\Downloads\\dec945d4ba1ac9c61e25a2a1b9bd57db52c22ef2.png",
    prod_43: "C:\\Users\\ASUS\\Downloads\\de3ff8cde99faea6b9d82bc43db30f262e975620.png",
    prod_44: "C:\\Users\\ASUS\\Downloads\\da842348aedf4412937495a925897b6662270fbf.png",
    prod_45: "C:\\Users\\ASUS\\Downloads\\c620895470fae447788c225ac1723cc5ade8bb99 (1).jpg",
    prod_46: "C:\\Users\\ASUS\\Downloads\\3353b2abcb67876766fc97a76a85987ba6bdd57e.png",
    prod_47: "C:\\Users\\ASUS\\Downloads\\cd1d794e9f0bb8cda572fe0f48ce6d99a2fb3f9c.jpg",
    prod_48: "C:\\Users\\ASUS\\Downloads\\5db48e4f9283cc451b5648129284f1148d5e00e8.png",
    prod_49: "C:\\Users\\ASUS\\Downloads\\953d29bc2fc94abe4005f0e217a5ead744317628.png",
    prod_50: "C:\\Users\\ASUS\\Downloads\\c620895470fae447788c225ac1723cc5ade8bb99 (2).jpg",
    prod_81: "C:\\Users\\ASUS\\Downloads\\42ec63fbb0e2afdd554bb5731c5c83e30cd12629.jpg",
    prod_82: "C:\\Users\\ASUS\\Downloads\\8d5b33b347ac36caa74a15cb7308c3bb5d0b31b0 (1).png",
    prod_83: "C:\\Users\\ASUS\\Downloads\\703d10341bb87ffc69979cc7317192663844f0db (1).png",
    prod_84: "C:\\Users\\ASUS\\Downloads\\2b515f9cd7f87d3813b9a5b7953b382bb5436d3f (1).png",
    prod_85: "C:\\Users\\ASUS\\Downloads\\7e9e63e4554242bde43a647cc507d41ef4461db9 (1).jpg",
    prod_86: "C:\\Users\\ASUS\\Downloads\\fee641cf9ca84b7ef8705a20da38d4e86892bfa6.png",
    prod_87: "C:\\Users\\ASUS\\Downloads\\e8cbe396f290f1183c9422b41f56db186710c250.png",
    prod_88: "C:\\Users\\ASUS\\Downloads\\1446b3285f7b3783649c433ea093b036447c5593.png",
    prod_89: "C:\\Users\\ASUS\\Downloads\\62b89efde2d072e6c8e126f1c8ac0f04ecc37330.png",
    prod_90: "C:\\Users\\ASUS\\Downloads\\c620895470fae447788c225ac1723cc5ade8bb99 (3).jpg",
    prod_121: "C:\\Users\\ASUS\\Downloads\\201798b03d1d115bf64001e2b9eb25d17201cef6.png",
    prod_122: "C:\\Users\\ASUS\\Downloads\\406ac2198ff3147546a5913d40c281b851078952 (2).png",
    prod_123: "C:\\Users\\ASUS\\Downloads\\5eefc6d4fe1f08c631c859e8595b2898f0395bc6.png",
    prod_124: "C:\\Users\\ASUS\\Downloads\\def810826436d6ab0e30c43679b54cdb9e10ea87.png",
    prod_125: "C:\\Users\\ASUS\\Downloads\\fe09e21d7059b9d1cb2863d0ee66e00029ad3f93.png",
    prod_126: "C:\\Users\\ASUS\\Downloads\\eaaca7541442662343736c7472642ac5043a80e8.jpg",
    prod_127: "C:\\Users\\ASUS\\Downloads\\dffc9d90c2665fed5c73bb322634a6b1e32e698a.png",
    prod_128: "C:\\Users\\ASUS\\Downloads\\3e4975c90384436f3001351ebe8463c3c9815b6e.png",
    prod_129: "C:\\Users\\ASUS\\Downloads\\54907582112a757ead9390610c7a9c6c49e4bc18.png",
    prod_130: "C:\\Users\\ASUS\\Downloads\\c620895470fae447788c225ac1723cc5ade8bb99 (4).jpg"
};

const CART_IMG_ICON = `<img src="C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 212137.png" alt="Keranjang">`;

const catalogSearchProducts = [];
searchCategories.forEach((cat, catIdx) => {
    for (let page = 1; page <= 4; page++) {
        for (let i = 1; i <= 10; i++) {
            const globalIdx = catIdx * 40 + (page - 1) * 10 + i;
            const page1Idx = catIdx * 40 + i;
            const isFirstPageDefault = (catIdx === 0 && page === 1);

            catalogSearchProducts.push({
                id: `prod_${globalIdx}`,
                category: cat,
                page: page,
                name: `${cat} ${searchSeriesModels[i - 1]} - Seri ${page}.${i} (${searchColors[i - 1]})`,
                displayTitle: isFirstPageDefault
                    ? `Tas Jinjing Unisex Duffle Bag Design.....`
                    : `${cat} ${searchSeriesModels[i - 1]} H${page}-${i}.....`,
                price: isFirstPageDefault ? 299000 : 299000 + ((page - 1) * 15000) + (catIdx * 10000),
                stock: isFirstPageDefault ? 30 : 30 - ((page + i) % 10),
                variant: searchColors[i - 1],
                image: catalogPage1Images[`prod_${page1Idx}`] || ""
            });
        }
    }
});

function parseJsonArray(raw) {
    if (!raw || typeof raw !== "string") return [];
    const trimmed = raw.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed) ? parsed : [];
    }
    return [];
}

function parseJsonObject(raw) {
    if (!raw || typeof raw !== "string") return null;
    const trimmed = raw.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
        return JSON.parse(trimmed);
    }
    return null;
}

function hasNegativeWord(text) {
    const lowerText = String(text || "").toLowerCase();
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

function validateProfileUsername(rawVal, liveOnly = false) {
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

function validateProfilePassword(rawVal, liveOnly = false) {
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

function validateProfilePhone(rawVal, liveOnly = false) {
    const val = String(rawVal || "");
    if (val.length === 0) return liveOnly ? "" : "Nomor Telepon wajib diisi";
    if (/\s/.test(val)) return "Nomor Telepon tidak boleh mengandung spasi";
    if (/[A-Za-z]/.test(val)) return "Nomor Telepon tidak boleh mengandung huruf";
    if (/[^0-9]/.test(val)) return "Nomor Telepon hanya boleh angka";
    if (val.length > 15) return "Nomor Telepon maksimal 15 angka";
    if (!liveOnly && !/^(08|62)/.test(val)) return "Nomor Telepon wajib diawali 08 atau 62";
    if (!liveOnly && val.length < 10) return "Nomor Telepon minimal 10 angka";
    return "";
}

function getActiveProfile() {
    const raw = localStorage.getItem("bagmade_active_user");
    if (!raw) {
        localStorage.setItem("bagmade_active_user", JSON.stringify(DEFAULT_PROFILE));
        return { ...DEFAULT_PROFILE };
    }

    const trimmed = raw.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
        const parsed = JSON.parse(trimmed);
        return {
            ...DEFAULT_PROFILE,
            ...parsed,
            name: (parsed.name || parsed.username || DEFAULT_PROFILE.name).slice(0, 22),
            username: (parsed.username || parsed.name || DEFAULT_PROFILE.username).slice(0, 22),
            avatar: (parsed.avatar && String(parsed.avatar).trim()) ? String(parsed.avatar).trim() : DEFAULT_AVATAR
        };
    }

    if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
        const parsedStr = JSON.parse(trimmed);
        const merged = { ...DEFAULT_PROFILE, username: parsedStr, name: parsedStr };
        localStorage.setItem("bagmade_active_user", JSON.stringify(merged));
        return merged;
    }

    const cleanName = trimmed || DEFAULT_PROFILE.username;
    const merged = { ...DEFAULT_PROFILE, username: cleanName, name: cleanName };
    localStorage.setItem("bagmade_active_user", JSON.stringify(merged));
    return merged;
}

function saveActiveProfile(profile) {
    const syncedProfile = {
        ...profile,
        cart: parseJsonArray(localStorage.getItem("bagmade_cart")),
        transactions: parseJsonArray(localStorage.getItem("bagmade_transactions")),
        shippingAddress: parseJsonObject(localStorage.getItem("bagmade_shipping_address"))
    };
    localStorage.setItem("bagmade_active_user", JSON.stringify(syncedProfile));

    const rawUsers = localStorage.getItem("bagmade_users");
    if (rawUsers) {
        const users = parseJsonArray(rawUsers);
        if (users.length > 0) {
            const idx = users.findIndex(u => u.email && u.email.toLowerCase() === syncedProfile.email.toLowerCase());
            if (idx !== -1) {
                users[idx] = { ...users[idx], ...syncedProfile };
                localStorage.setItem("bagmade_users", JSON.stringify(users));
            }
        }
    }
}

function saveCurrentAccountStateBeforeLogout() {
    const profile = getActiveProfile();
    saveActiveProfile(profile);
    localStorage.removeItem("bagmade_active_user");
    localStorage.removeItem("bagmade_cart");
    localStorage.removeItem("bagmade_transactions");
    localStorage.removeItem("bagmade_shipping_address");
    localStorage.removeItem("bagmade_checkout_items");
}

function compressAvatarImage(dataUrl, callback) {
    const img = new Image();
    img.onload = function () {
        const size = 256;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");

        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;

        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        callback(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.src = dataUrl;
}

function formatPhoneDisplay(digits) {
    return String(digits || "").replace(/[^0-9]/g, "");
}

function formatDateDisplay(isoDate) {
    if (!isoDate || !isoDate.includes("-")) return "";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.innerHTML = `<span class="toast-check">&#10003;</span> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

function renderProfileUI(profile) {
    const displayName = (profile.name || profile.username || "").trim().slice(0, 22);

    document.getElementById("profileDisplayName").textContent = displayName;
    document.getElementById("profileDisplayEmail").textContent = profile.email;

    document.getElementById("navShortUser").textContent = displayName.length > 7
        ? displayName.slice(0, 7) + "..."
        : displayName;
    document.getElementById("navFullUser").textContent = displayName.length > 22
        ? displayName.slice(0, 22)
        : displayName;

    const avatarSrc = (profile.avatar && String(profile.avatar).trim())
        ? String(profile.avatar).trim()
        : DEFAULT_AVATAR;
    document.getElementById("navAvatarTop").setAttribute("src", avatarSrc);
    document.getElementById("navAvatarDropdown").setAttribute("src", avatarSrc);
    document.getElementById("profileBigAvatar").setAttribute("src", avatarSrc);

    document.getElementById("inputNama").value = displayName;
    document.getElementById("inputEmail").value = profile.email;
    document.getElementById("inputPassword").value = profile.password;
    document.getElementById("inputPhone").value = formatPhoneDisplay(profile.phone);
    document.getElementById("inputGender").value = profile.gender;
    document.getElementById("inputBirthDate").value = profile.birthDate;
    document.getElementById("inputBirthDisplay").value = formatDateDisplay(profile.birthDate);

    document.querySelectorAll(".gender-option-item").forEach(opt => {
        opt.classList.toggle("selected", opt.dataset.value === profile.gender);
    });
}

function syncProfileAvatar() {
    const topAvatar = document.getElementById("navAvatarTop");
    const dropdownAvatar = document.getElementById("navAvatarDropdown");
    const bigAvatar = document.getElementById("profileBigAvatar");
    if (!topAvatar) return;

    const applyAvatar = () => {
        const profile = getActiveProfile();
        const src = (profile.avatar && String(profile.avatar).trim())
            ? String(profile.avatar).trim()
            : DEFAULT_AVATAR;
        if (topAvatar.getAttribute("src") !== src) topAvatar.setAttribute("src", src);
        if (dropdownAvatar && dropdownAvatar.getAttribute("src") !== src) dropdownAvatar.setAttribute("src", src);
        if (bigAvatar && bigAvatar.getAttribute("src") !== src) bigAvatar.setAttribute("src", src);
    };

    applyAvatar();
    window.addEventListener("pageshow", applyAvatar);
}

function setupProfileEditing() {
    let profile = getActiveProfile();
    renderProfileUI(profile);

    const btnEditAvatar = document.getElementById("btnEditAvatar");
    const inputAvatarFile = document.getElementById("inputAvatarFile");

    const boxNama = document.getElementById("boxNama");
    const inputNama = document.getElementById("inputNama");
    const btnEditNama = document.getElementById("btnEditNama");
    const btnSaveNama = document.getElementById("btnSaveNama");
    const errNama = document.getElementById("errNama");

    const boxPassword = document.getElementById("boxPassword");
    const inputPassword = document.getElementById("inputPassword");
    const btnEditPassword = document.getElementById("btnEditPassword");
    const btnSavePassword = document.getElementById("btnSavePassword");
    const errPassword = document.getElementById("errPassword");

    const boxPhone = document.getElementById("boxPhone");
    const inputPhone = document.getElementById("inputPhone");
    const btnEditPhone = document.getElementById("btnEditPhone");
    const btnSavePhone = document.getElementById("btnSavePhone");
    const errPhone = document.getElementById("errPhone");

    const boxGender = document.getElementById("boxGender");
    const btnGenderDropdown = document.getElementById("btnGenderDropdown");
    const genderOptions = document.getElementById("genderOptions");

    const boxBirth = document.getElementById("boxBirth");
    const inputBirthDate = document.getElementById("inputBirthDate");
    const btnEditBirth = document.getElementById("btnEditBirth");
    const errBirth = document.getElementById("errBirth");

    inputNama.removeAttribute("maxlength");
    inputPhone.setAttribute("inputmode", "numeric");

    function cancelAllActiveEdits(exceptField) {
        if (exceptField !== "nama" && boxNama.classList.contains("editing")) {
            inputNama.value = (profile.name || profile.username || "").trim().slice(0, 22);
            inputNama.readOnly = true;
            boxNama.classList.remove("editing");
            errNama.textContent = "";
        }
        if (exceptField !== "password" && boxPassword.classList.contains("editing")) {
            inputPassword.value = profile.password;
            inputPassword.type = "password";
            inputPassword.readOnly = true;
            boxPassword.classList.remove("editing");
            errPassword.textContent = "";
        }
        if (exceptField !== "phone" && boxPhone.classList.contains("editing")) {
            inputPhone.value = formatPhoneDisplay(profile.phone);
            inputPhone.readOnly = true;
            boxPhone.classList.remove("editing");
            errPhone.textContent = "";
        }
        if (exceptField !== "gender") {
            genderOptions.classList.remove("show");
        }
        if (exceptField !== "birth" && (boxBirth.classList.contains("editing") || boxBirth.classList.contains("date-active"))) {
            inputBirthDate.value = profile.birthDate;
            boxBirth.classList.remove("date-active", "editing");
            if (errBirth) errBirth.textContent = "";
        }
    }

    if (btnEditAvatar && inputAvatarFile) {
        btnEditAvatar.addEventListener("click", () => {
            cancelAllActiveEdits("avatar");
            inputAvatarFile.click();
        });

        inputAvatarFile.addEventListener("change", () => {
            const file = inputAvatarFile.files && inputAvatarFile.files[0];
            if (!file) return;
            if (!file.type || !file.type.startsWith("image/")) {
                inputAvatarFile.value = "";
                return;
            }

            const reader = new FileReader();
            reader.onload = function (event) {
                const result = event.target && event.target.result;
                if (!result) return;

                compressAvatarImage(result, function (compressedDataUrl) {
                    profile.avatar = compressedDataUrl;
                    saveActiveProfile(profile);
                    renderProfileUI(profile);
                    showToast("Foto profil berhasil diperbarui!");
                    inputAvatarFile.value = "";
                });
            };
            reader.readAsDataURL(file);
        });
    }

    btnEditNama.addEventListener("click", () => {
        cancelAllActiveEdits("nama");
        errNama.textContent = "";
        boxNama.classList.add("editing");
        inputNama.readOnly = false;
        inputNama.focus();
        inputNama.setSelectionRange(inputNama.value.length, inputNama.value.length);
    });

    inputNama.addEventListener("input", () => {
        if (inputNama.readOnly) return;
        errNama.textContent = validateProfileUsername(inputNama.value, true);
    });

    const saveNama = () => {
        const val = inputNama.value;
        const errorMsg = validateProfileUsername(val, false);
        if (errorMsg) {
            errNama.textContent = errorMsg;
            inputNama.focus();
            return;
        }

        profile.name = val;
        profile.username = val;
        saveActiveProfile(profile);
        inputNama.readOnly = true;
        boxNama.classList.remove("editing");
        errNama.textContent = "";
        renderProfileUI(profile);
        showToast("Username berhasil diperbarui!");
    };

    btnSaveNama.addEventListener("click", saveNama);
    inputNama.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !inputNama.readOnly) {
            e.preventDefault();
            saveNama();
        } else if (e.key === "Escape" && !inputNama.readOnly) {
            cancelAllActiveEdits("");
        }
    });

    btnEditPassword.addEventListener("click", () => {
        cancelAllActiveEdits("password");
        errPassword.textContent = "";
        boxPassword.classList.add("editing");
        inputPassword.type = "text";
        inputPassword.readOnly = false;
        inputPassword.focus();
        inputPassword.setSelectionRange(inputPassword.value.length, inputPassword.value.length);
    });

    inputPassword.addEventListener("input", () => {
        if (inputPassword.readOnly) return;
        errPassword.textContent = validateProfilePassword(inputPassword.value, true);
    });

    const savePassword = () => {
        const val = inputPassword.value;
        const errorMsg = validateProfilePassword(val, false);
        if (errorMsg) {
            errPassword.textContent = errorMsg;
            inputPassword.focus();
            return;
        }

        profile.password = val;
        saveActiveProfile(profile);
        inputPassword.type = "password";
        inputPassword.readOnly = true;
        boxPassword.classList.remove("editing");
        errPassword.textContent = "";
        renderProfileUI(profile);
        showToast("Password berhasil diperbarui!");
    };

    btnSavePassword.addEventListener("click", savePassword);
    inputPassword.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !inputPassword.readOnly) {
            e.preventDefault();
            savePassword();
        } else if (e.key === "Escape" && !inputPassword.readOnly) {
            cancelAllActiveEdits("");
        }
    });

    btnEditPhone.addEventListener("click", () => {
        cancelAllActiveEdits("phone");
        errPhone.textContent = "";
        boxPhone.classList.add("editing");
        inputPhone.value = formatPhoneDisplay(profile.phone);
        inputPhone.readOnly = false;
        inputPhone.focus();
        inputPhone.setSelectionRange(inputPhone.value.length, inputPhone.value.length);
    });

    inputPhone.addEventListener("input", () => {
        if (inputPhone.readOnly) return;
        errPhone.textContent = validateProfilePhone(inputPhone.value, true);
    });

    const savePhone = () => {
        const val = inputPhone.value;
        const errorMsg = validateProfilePhone(val, false);
        if (errorMsg) {
            errPhone.textContent = errorMsg;
            inputPhone.focus();
            return;
        }

        profile.phone = val;
        saveActiveProfile(profile);
        inputPhone.readOnly = true;
        boxPhone.classList.remove("editing");
        errPhone.textContent = "";
        renderProfileUI(profile);
        showToast("Nomor Telepon berhasil diperbarui!");
    };

    btnSavePhone.addEventListener("click", savePhone);
    inputPhone.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !inputPhone.readOnly) {
            e.preventDefault();
            savePhone();
        } else if (e.key === "Escape" && !inputPhone.readOnly) {
            cancelAllActiveEdits("");
        }
    });

    const toggleGenderMenu = (e) => {
        e.stopPropagation();
        cancelAllActiveEdits("gender");
        genderOptions.classList.toggle("show");
    };

    btnGenderDropdown.addEventListener("click", toggleGenderMenu);
    boxGender.addEventListener("click", toggleGenderMenu);

    document.querySelectorAll(".gender-option-item").forEach(option => {
        option.addEventListener("click", (e) => {
            e.stopPropagation();
            profile.gender = option.dataset.value;
            saveActiveProfile(profile);
            renderProfileUI(profile);
            genderOptions.classList.remove("show");
            showToast("Jenis Kelamin berhasil diperbarui!");
        });
    });

    document.addEventListener("click", () => {
        genderOptions.classList.remove("show");
    });

    btnEditBirth.addEventListener("click", () => {
        cancelAllActiveEdits("birth");
        boxBirth.classList.add("date-active", "editing");
        if (typeof inputBirthDate.showPicker === "function") {
            inputBirthDate.showPicker();
        } else {
            inputBirthDate.focus();
        }
    });

    inputBirthDate.addEventListener("change", () => {
        if (inputBirthDate.value) {
            profile.birthDate = inputBirthDate.value;
            saveActiveProfile(profile);
            renderProfileUI(profile);
            showToast("Tanggal Lahir berhasil diperbarui!");
        }
        boxBirth.classList.remove("date-active", "editing");
    });

    inputBirthDate.addEventListener("blur", () => {
        boxBirth.classList.remove("date-active", "editing");
    });

    const doLogout = () => {
        saveCurrentAccountStateBeforeLogout();
        window.location.href = "Web.html";
    };

    document.getElementById("btnProfileLogout").addEventListener("click", doLogout);
    const navLogout = document.getElementById("btnLogout");
    if (navLogout) {
        navLogout.addEventListener("click", saveCurrentAccountStateBeforeLogout);
    }
}

function getCart() {
    const raw = localStorage.getItem("bagmade_cart");
    if (raw === null) {
        localStorage.setItem("bagmade_cart", JSON.stringify([]));
        return [];
    }
    return parseJsonArray(raw);
}

function updateCartBadge(animate = false) {
    const cart = getCart();
    const badge = document.getElementById("cartBadge");
    const cartBtn = document.getElementById("navCartBtn");
    if (badge) badge.textContent = cart.length;
    if (animate && cartBtn) {
        cartBtn.classList.remove("bump");
        void cartBtn.offsetWidth;
        cartBtn.classList.add("bump");
    }
}

function createSearchCardHTML(item) {
    return `
        <div class="h-catalog-item" data-id="${item.id}">
            <div class="h-card-box" onclick="openDetail('${item.id}')">
                <img class="h-card-img" src="${item.image}" alt="${item.name}">
                <div class="h-card-info">
                    <p class="h-card-title">${item.name}</p>
                    <div class="h-card-meta">
                        <span>Rp ${item.price.toLocaleString("id-ID")}</span>
                        <span>Stok : ${item.stock}</span>
                    </div>
                </div>
            </div>
            <div class="h-card-buttons">
                <button type="button" class="btn-h-buy" onclick="buyNow('${item.id}')">Beli Sekarang</button>
                <button type="button" class="btn-h-cart" onclick="addToCartAnim(this, '${item.id}')" title="Tambah ke Keranjang">${CART_IMG_ICON}</button>
            </div>
        </div>
    `;
}

function openDetail(id) {
    const product = catalogSearchProducts.find(p => p.id === id);
    if (product) {
        localStorage.setItem("bagmade_selected_product", JSON.stringify(product));
        window.location.href = DETAIL_PAGE;
    }
}

function addToCartAnim(btnElement, id) {
    const product = catalogSearchProducts.find(p => p.id === id);
    if (!product) return;

    const cart = getCart();
    const existing = cart.find(c => c.id === product.id);
    if (existing) {
        existing.qty += 1;
        if (product.image) existing.image = product.image;
    } else {
        cart.push({ ...product, qty: 1, checked: true });
    }
    localStorage.setItem("bagmade_cart", JSON.stringify(cart));
    saveActiveProfile(getActiveProfile());

    btnElement.classList.add("added");
    setTimeout(() => {
        btnElement.classList.remove("added");
    }, 500);

    updateCartBadge(true);
    showToast("Berhasil ditambahkan ke keranjang!");
}

function buyNow(id) {
    const product = catalogSearchProducts.find(p => p.id === id);
    if (product) {
        localStorage.setItem("bagmade_checkout_items", JSON.stringify([{ ...product, qty: 1, note: "" }]));
        localStorage.setItem("bagmade_checkout_source", "direct");
        window.location.href = "Pembayaran.html";
    }
}

function setupHoverDropdown() {
    const wrap = document.getElementById("profileDropdownWrap");
    const backdrop = document.getElementById("navBackdrop");

    if (wrap && backdrop) {
        wrap.addEventListener("mouseenter", () => {
            wrap.classList.add("open");
            backdrop.classList.add("show");
        });
        wrap.addEventListener("mouseleave", () => {
            wrap.classList.remove("open");
            backdrop.classList.remove("show");
        });
        backdrop.addEventListener("click", () => {
            wrap.classList.remove("open");
            backdrop.classList.remove("show");
        });
    }
}

function setupSearch() {
    const searchInput = document.getElementById("searchInput");
    const mainContent = document.getElementById("mainContent");
    const searchSection = document.getElementById("searchSection");
    const searchGrid = document.getElementById("searchGrid");

    searchInput.addEventListener("input", function () {
        const keyword = this.value.trim().toLowerCase();
        if (!keyword) {
            mainContent.style.display = "block";
            searchSection.style.display = "none";
            return;
        }

        mainContent.style.display = "none";
        searchSection.style.display = "block";

        const words = keyword.split(/\s+/);
        const filtered = catalogSearchProducts.filter(p => {
            const searchableText = `${p.name} ${p.category} ${p.variant} ${p.displayTitle}`.toLowerCase();
            return words.every(w => searchableText.includes(w));
        });

        if (filtered.length === 0) {
            searchGrid.innerHTML = `<div class="not-found-box">Produk tidak ditemukan</div>`;
        } else {
            searchGrid.innerHTML = filtered.slice(0, 18).map(createSearchCardHTML).join("");
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartBadge(false);
    setupHoverDropdown();
    syncProfileAvatar();
    setupProfileEditing();
    setupSearch();
});