const DEFAULT_AVATAR = "C:\\Users\\ASUS\\Downloads\\562ebed9cd49b9a09baa35eddfe86b00.jpg";

const defaultDetailProduct = {
    id: "detail_default",
    name: "Hamlin Stevie Tas Travel Jinjing Unisex Duffle Bag Design Casual Large Storage Material Leather ORIGINAL - Black",
    price: 329000,
    stock: 19,
    category: "Tas Jinjing",
    variant: "Black",
    image: ""
};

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

const CART_ICON_SRC = "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 212137.png";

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

function parseJsonObject(raw) {
    if (!raw || typeof raw !== "string") return null;
    const trimmed = raw.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
        return JSON.parse(trimmed);
    }
    return null;
}

function parseJsonArray(raw) {
    if (!raw || typeof raw !== "string") return [];
    const trimmed = raw.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed) ? parsed : [];
    }
    return [];
}

function syncActiveAccountData() {
    const activeUser = parseJsonObject(localStorage.getItem("bagmade_active_user"));
    if (!activeUser || !activeUser.email) return;

    activeUser.cart = parseJsonArray(localStorage.getItem("bagmade_cart"));
    activeUser.transactions = parseJsonArray(localStorage.getItem("bagmade_transactions"));
    activeUser.shippingAddress = parseJsonObject(localStorage.getItem("bagmade_shipping_address"));
    localStorage.setItem("bagmade_active_user", JSON.stringify(activeUser));

    const users = parseJsonArray(localStorage.getItem("bagmade_users"));
    const idx = users.findIndex(u => u.email && u.email.toLowerCase() === activeUser.email.toLowerCase());
    if (idx !== -1) {
        users[idx] = { ...users[idx], ...activeUser };
        localStorage.setItem("bagmade_users", JSON.stringify(users));
    }
}

let activeProduct = parseJsonObject(localStorage.getItem("bagmade_selected_product")) || defaultDetailProduct;
let currentQty = 1;
let pendingCheckoutPayload = null;

function validateLabelAlamat(rawVal, liveOnly = false) {
    const raw = String(rawVal || "");
    const val = raw.trim();
    if (!val) return liveOnly ? "" : "Wajib diisi";
    if (/[0-9]/.test(raw)) return "Label Alamat tidak boleh mengandung angka";
    if (/[^A-Za-z\s]/.test(raw)) return "Label Alamat tidak boleh mengandung simbol atau tanda baca khusus";
    if (val.length > 22) return "Label Alamat maksimal 22 karakter";
    if (!liveOnly && val.length < 3) return "Label Alamat minimal 3 karakter";
    return "";
}

function validateRecipientName(rawVal, liveOnly = false) {
    const raw = String(rawVal || "");
    const val = raw.trim();
    if (!val) return liveOnly ? "" : "Wajib diisi";
    if (/[0-9]/.test(raw)) return "Nama Penerima tidak boleh mengandung angka";
    if (/[^A-Za-z\s.,']/.test(raw)) return "Tanda baca hanya dibolehkan titik ., koma ,, atau petik '";
    const letterCount = (val.match(/[A-Za-z]/g) || []).length;
    if (val.length > 55) return "Nama Penerima maksimal 55 huruf";
    if (!liveOnly && letterCount < 3) return "Nama Penerima minimal 3 huruf";
    return "";
}

function validatePhoneNumber(rawVal, liveOnly = false) {
    const val = String(rawVal || "");
    if (!val.trim()) return liveOnly ? "" : "Wajib diisi";
    if (/\s/.test(val)) return "Nomor Telepon tidak boleh mengandung spasi";
    if (/[A-Za-z]/.test(val)) return "Nomor Telepon tidak boleh mengandung huruf";
    if (/[^0-9]/.test(val)) return "Nomor Telepon hanya boleh angka";
    if (val.length > 15) return "Nomor Telepon maksimal 15 angka";
    if (!liveOnly && !/^(08|62)/.test(val)) return "Nomor Telepon wajib diawali 08 atau 62";
    if (!liveOnly && val.length < 10) return "Nomor Telepon minimal 10 angka";
    return "";
}

function validateStreetAddress(rawVal, liveOnly = false) {
    const raw = String(rawVal || "");
    const val = raw.trim();
    if (!val) return liveOnly ? "" : "Wajib diisi";
    if (/[^A-Za-z0-9,\s]/.test(raw)) return "Tanda baca hanya dibolehkan tanda baca koma ,";
    if (val.length > 111) return "Alamat Jalan & RT/RW maksimal 111 karakter";
    if (!liveOnly && (!/[A-Za-z]/.test(val) || !/[0-9]/.test(val))) return "Alamat Jalan & RT/RW harus gabungan huruf dan angka";
    if (!liveOnly && val.length < 10) return "Alamat Jalan & RT/RW minimal 10 karakter";
    return "";
}

function validateSubDistrict(rawVal, liveOnly = false) {
    const raw = String(rawVal || "");
    const val = raw.trim();
    if (!val) return liveOnly ? "" : "Wajib diisi";
    if (/[0-9]/.test(raw)) return "Kelurahan & Kecamatan tidak boleh mengandung angka";
    if (/[^A-Za-z,\s]/.test(raw)) return "Tanda baca hanya dibolehkan tanda baca koma ,";
    if (val.length > 55) return "Kelurahan & Kecamatan maksimal 55 huruf";
    const letterCount = (val.match(/[A-Za-z]/g) || []).length;
    if (!liveOnly && letterCount < 10) return "Kelurahan & Kecamatan minimal 10 huruf";
    return "";
}

function validateCityProvincePostal(rawVal, liveOnly = false) {
    const raw = String(rawVal || "");
    const val = raw.trim();
    if (!val) return liveOnly ? "" : "Wajib diisi";
    if (/[^A-Za-z0-9,\s]/.test(raw)) return "Tanda baca hanya dibolehkan tanda baca koma ,";
    if (val.length > 55) return "Kota, Provinsi & Kode Pos maksimal 55 karakter";
    if (liveOnly) return "";
    const parts = val.split(",").map(p => p.trim());
    if (parts.length < 2 || parts.some(p => !p)) {
        return "Pisahkan nama daerah dan kode pos dengan tanda baca koma ,";
    }
    const postalPart = parts[parts.length - 1];
    const regionParts = parts.slice(0, -1);
    if (regionParts.some(p => /[0-9]/.test(p))) {
        return "Nama daerah hanya boleh huruf, tidak boleh mengandung angka";
    }
    if (!/^[0-9]+$/.test(postalPart)) {
        return "Kode pos hanya boleh angka di bagian akhir";
    }
    if (postalPart.length !== 5) {
        return "Kode pos wajib memuat 5 digit angka";
    }
    if (val.length < 10) {
        return "Kota, Provinsi & Kode Pos minimal 10 karakter";
    }
    return "";
}

function getProfilePhone() {
    const activeUser = parseJsonObject(localStorage.getItem("bagmade_active_user"));
    if (activeUser && activeUser.phone) {
        const clean = String(activeUser.phone).replace(/[^0-9]/g, "");
        if (/^(08|62)/.test(clean)) {
            return clean;
        }
    }
    return "";
}

function hasRegisteredAddress() {
    const saved = parseJsonObject(localStorage.getItem("bagmade_shipping_address"));
    if (!saved) return false;
    const cityPostalVal = saved.cityProvincePostal || "";
    return (
        !validateLabelAlamat(saved.labelAlamat || "", false) &&
        !validateRecipientName(saved.recipientName || "", false) &&
        !validatePhoneNumber(saved.phone || "", false) &&
        !validateStreetAddress(saved.streetAddress || "", false) &&
        !validateSubDistrict(saved.subDistrict || "", false) &&
        !validateCityProvincePostal(cityPostalVal, false)
    );
}

function clearAddressErrors() {
    const ids = [
        "errBmLabelAlamat",
        "errBmRecipientName",
        "errBmPhone",
        "errBmStreetAddress",
        "errBmSubDistrict",
        "errBmCityProvincePostal"
    ];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = "";
    });
}

function ensureAddressModal() {
    if (!document.getElementById("bmAddressModalStyle")) {
        const style = document.createElement("style");
        style.id = "bmAddressModalStyle";
        style.textContent = `
            .bm-addr-backdrop {
                position: fixed;
                inset: 0;
                background-color: rgba(0, 0, 0, 0.38);
                backdrop-filter: blur(2px);
                z-index: 5000;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 12px 16px;
            }
            .bm-addr-backdrop.show { display: flex; }
            .bm-addr-dialog {
                background-color: #ffffff;
                width: 100%;
                max-width: 465px;
                max-height: 94vh;
                overflow-y: auto;
                border-radius: 24px;
                padding: 18px 28px;
                box-shadow: 0 12px 32px rgba(0, 0, 0, 0.22);
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            }
            .bm-addr-dialog h2 {
                font-size: 20px;
                font-weight: 800;
                line-height: 1.2;
                margin: 0 0 10px 0;
                color: #111111;
            }
            .bm-addr-field { margin-bottom: 8px; }
            .bm-addr-field label {
                display: block;
                font-size: 13px;
                font-weight: 700;
                line-height: 1.25;
                margin-bottom: 4px;
                color: #111111;
            }
            .bm-addr-field input {
                width: 100%;
                height: 36px;
                border: 1px solid #cccccc;
                border-radius: 12px;
                padding: 0 14px;
                font-size: 13.5px;
                outline: none;
                box-sizing: border-box;
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            }
            .bm-addr-field input:focus { border-color: #612a05; }
            .bm-field-error {
                display: block;
                font-size: 11px;
                color: #c62828;
                margin-top: 2px;
                line-height: 1.2;
            }
            .bm-field-error:empty { display: none; }
            .bm-addr-btns { display: flex; gap: 16px; margin-top: 14px; }
            .bm-addr-cancel {
                flex: 1;
                height: 40px;
                border-radius: 12px;
                border: 1px solid #c59b76;
                background-color: #ffffff;
                color: #a87e58;
                font-size: 14.5px;
                font-weight: 600;
                cursor: pointer;
            }
            .bm-addr-save {
                flex: 1;
                height: 40px;
                border-radius: 12px;
                border: none;
                background-color: #612a05;
                color: #ffffff;
                font-size: 14.5px;
                font-weight: 600;
                cursor: pointer;
            }
        `;
        document.head.appendChild(style);
    }

    let modal = document.getElementById("bmAddressModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "bmAddressModal";
    modal.className = "bm-addr-backdrop";
    modal.innerHTML = `
        <div class="bm-addr-dialog">
            <h2>Daftarkan Alamat</h2>
            <form id="bmAddressForm" novalidate>
                <div class="bm-addr-field">
                    <label for="bmLabelAlamat">Label Alamat</label>
                    <input type="text" id="bmLabelAlamat" placeholder="Contoh: Rumah">
                    <small class="bm-field-error" id="errBmLabelAlamat"></small>
                </div>
                <div class="bm-addr-field">
                    <label for="bmRecipientName">Nama Penerima</label>
                    <input type="text" id="bmRecipientName" placeholder="Contoh: Finsya Bayu">
                    <small class="bm-field-error" id="errBmRecipientName"></small>
                </div>
                <div class="bm-addr-field">
                    <label for="bmPhone">Nomor HP</label>
                    <input type="text" id="bmPhone" inputmode="numeric" placeholder="Contoh: 081234567890">
                    <small class="bm-field-error" id="errBmPhone"></small>
                </div>
                <div class="bm-addr-field">
                    <label for="bmStreetAddress">Alamat Jalan &amp; RT/RW</label>
                    <input type="text" id="bmStreetAddress" placeholder="Contoh: Jl Merdeka No 10, RT 01, RW 02">
                    <small class="bm-field-error" id="errBmStreetAddress"></small>
                </div>
                <div class="bm-addr-field">
                    <label for="bmSubDistrict">Kelurahan &amp; Kecamatan</label>
                    <input type="text" id="bmSubDistrict" placeholder="Contoh: Kebonsari, Sukun">
                    <small class="bm-field-error" id="errBmSubDistrict"></small>
                </div>
                <div class="bm-addr-field">
                    <label for="bmCityProvincePostal">Kota, Provinsi &amp; Kode Pos</label>
                    <input type="text" id="bmCityProvincePostal" placeholder="Contoh: Kota Malang, Jawa Timur, 65147">
                    <small class="bm-field-error" id="errBmCityProvincePostal"></small>
                </div>
                <div class="bm-addr-btns">
                    <button type="button" class="bm-addr-cancel" id="bmCancelAddrModal">Batalkan</button>
                    <button type="submit" class="bm-addr-save">Simpan Alamat</button>
                </div>
            </form>
        </div>
    `;
    document.body.appendChild(modal);

    const fieldConfigs = [
        ["bmLabelAlamat", "errBmLabelAlamat", validateLabelAlamat],
        ["bmRecipientName", "errBmRecipientName", validateRecipientName],
        ["bmPhone", "errBmPhone", validatePhoneNumber],
        ["bmStreetAddress", "errBmStreetAddress", validateStreetAddress],
        ["bmSubDistrict", "errBmSubDistrict", validateSubDistrict],
        ["bmCityProvincePostal", "errBmCityProvincePostal", validateCityProvincePostal]
    ];

    fieldConfigs.forEach(([inputId, errId, validator]) => {
        const inputEl = document.getElementById(inputId);
        const errEl = document.getElementById(errId);
        if (!inputEl || !errEl) return;
        inputEl.addEventListener("input", function () {
            errEl.textContent = validator(this.value, true);
        });
    });

    document.getElementById("bmCancelAddrModal").addEventListener("click", function () {
        modal.classList.remove("show");
        document.body.style.overflow = "";
        pendingCheckoutPayload = null;
    });

    document.getElementById("bmAddressForm").addEventListener("submit", function (e) {
        e.preventDefault();
        clearAddressErrors();

        const labelAlamat = document.getElementById("bmLabelAlamat").value;
        const recipientName = document.getElementById("bmRecipientName").value;
        const phone = document.getElementById("bmPhone").value;
        const streetAddress = document.getElementById("bmStreetAddress").value;
        const subDistrict = document.getElementById("bmSubDistrict").value;
        const cityProvincePostal = document.getElementById("bmCityProvincePostal").value;

        const errLabel = validateLabelAlamat(labelAlamat, false);
        const errRecipient = validateRecipientName(recipientName, false);
        const errPhone = validatePhoneNumber(phone, false);
        const errStreet = validateStreetAddress(streetAddress, false);
        const errSubDistrict = validateSubDistrict(subDistrict, false);
        const errCityProvincePostal = validateCityProvincePostal(cityProvincePostal, false);

        document.getElementById("errBmLabelAlamat").textContent = errLabel;
        document.getElementById("errBmRecipientName").textContent = errRecipient;
        document.getElementById("errBmPhone").textContent = errPhone;
        document.getElementById("errBmStreetAddress").textContent = errStreet;
        document.getElementById("errBmSubDistrict").textContent = errSubDistrict;
        document.getElementById("errBmCityProvincePostal").textContent = errCityProvincePostal;

        if (errLabel || errRecipient || errPhone || errStreet || errSubDistrict || errCityProvincePostal) {
            return;
        }

        localStorage.setItem("bagmade_shipping_address", JSON.stringify({
            labelAlamat: labelAlamat.trim(),
            recipientName: recipientName.trim(),
            phone: phone.trim(),
            streetAddress: streetAddress.trim(),
            subDistrict: subDistrict.trim(),
            cityProvincePostal: cityProvincePostal.trim()
        }));
        syncActiveAccountData();

        modal.classList.remove("show");
        document.body.style.overflow = "";

        if (pendingCheckoutPayload) {
            localStorage.setItem("bagmade_checkout_items", JSON.stringify(pendingCheckoutPayload.items));
            localStorage.setItem("bagmade_checkout_source", pendingCheckoutPayload.source);
            pendingCheckoutPayload = null;
            window.location.href = "Pembayaran.html";
        }
    });

    return modal;
}

function proceedToCheckout(items, source) {
    if (hasRegisteredAddress()) {
        localStorage.setItem("bagmade_checkout_items", JSON.stringify(items));
        localStorage.setItem("bagmade_checkout_source", source);
        window.location.href = "Pembayaran.html";
        return;
    }

    const modal = ensureAddressModal();
    document.getElementById("bmLabelAlamat").value = "";
    document.getElementById("bmRecipientName").value = "";
    document.getElementById("bmPhone").value = getProfilePhone();
    document.getElementById("bmStreetAddress").value = "";
    document.getElementById("bmSubDistrict").value = "";
    document.getElementById("bmCityProvincePostal").value = "";
    clearAddressErrors();

    pendingCheckoutPayload = { items, source };
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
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

function showCartToast() {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.innerHTML = `<span>✓</span> <span>Berhasil ditambahkan ke keranjang!</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
}

function formatRpNoSpace(num) {
    return "Rp" + num.toLocaleString("id-ID");
}

function formatMax30Chars(text) {
    return text.length > 30 ? text.substring(0, 30) + "..." : text;
}

function updateQtyUI() {
    document.getElementById("qtyValue").textContent = currentQty;
    document.getElementById("subtotalPrice").textContent = formatRpNoSpace(activeProduct.price * currentQty);
    const btnMinus = document.getElementById("btnMinus");
    btnMinus.classList.toggle("disabled", currentQty <= 1);
}

function getRecCardElement(id) {
    return document.querySelector(`#recGrid .h-catalog-item[data-id="${id}"]`);
}

function getRecProductFromDOM(id) {
    const card = getRecCardElement(id);
    if (!card) return null;

    const imgEl = card.querySelector(".h-card-img");
    const titleEl = card.querySelector(".h-card-title");
    const rawSrc = imgEl ? imgEl.getAttribute("src") : "";

    return {
        id: card.dataset.id,
        name: card.dataset.name || (imgEl ? imgEl.alt : "") || (titleEl ? titleEl.textContent.trim() : ""),
        price: Number(card.dataset.price) || 0,
        stock: Number(card.dataset.stock) || 0,
        category: card.dataset.category || "Tas Tangan",
        variant: card.dataset.variant || "",
        image: rawSrc ? rawSrc.trim() : ""
    };
}

function selectRecProduct(id) {
    const prod = getRecProductFromDOM(id);
    if (prod) {
        localStorage.setItem("bagmade_selected_product", JSON.stringify(prod));
        window.location.href = "Detail.html";
    }
}

function addRecToCart(btnEl, id) {
    const prod = getRecProductFromDOM(id);
    if (!prod) return;

    const cart = getCart();
    const existing = cart.find(c => c.id === prod.id);
    if (existing) {
        existing.qty += 1;
        if (prod.image) existing.image = prod.image;
    } else {
        cart.push({ ...prod, qty: 1, checked: true });
    }
    localStorage.setItem("bagmade_cart", JSON.stringify(cart));
    syncActiveAccountData();

    btnEl.classList.add("added");
    setTimeout(() => {
        btnEl.classList.remove("added");
    }, 500);

    updateCartBadge(true);
    showCartToast();
}

function buyRecNow(id) {
    const prod = getRecProductFromDOM(id);
    if (prod) {
        proceedToCheckout([{ ...prod, qty: 1, note: "" }], "direct");
    }
}

function selectSearchProduct(id) {
    const prod = catalogSearchProducts.find(p => p.id === id);
    if (prod) {
        localStorage.setItem("bagmade_selected_product", JSON.stringify(prod));
        window.location.href = "Detail.html";
    }
}

function addSearchToCart(btnEl, id) {
    const prod = catalogSearchProducts.find(p => p.id === id);
    if (!prod) return;

    const cart = getCart();
    const existing = cart.find(c => c.id === prod.id);
    if (existing) {
        existing.qty += 1;
        if (prod.image) existing.image = prod.image;
    } else {
        cart.push({ ...prod, qty: 1, checked: true });
    }
    localStorage.setItem("bagmade_cart", JSON.stringify(cart));
    syncActiveAccountData();

    btnEl.classList.add("added");
    setTimeout(() => {
        btnEl.classList.remove("added");
    }, 500);

    updateCartBadge(true);
    showCartToast();
}

function buySearchNow(id) {
    const prod = catalogSearchProducts.find(p => p.id === id);
    if (prod) {
        proceedToCheckout([{ ...prod, qty: 1, note: "" }], "direct");
    }
}

function createSearchCardHTML(item) {
    return `
        <div class="h-catalog-item" data-id="${item.id}">
            <div class="h-card-box" onclick="selectSearchProduct('${item.id}')">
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
                <button type="button" class="btn-h-buy" onclick="buySearchNow('${item.id}')">Beli Sekarang</button>
                <button type="button" class="btn-h-cart" onclick="addSearchToCart(this, '${item.id}')" title="Tambah ke Keranjang">
                    <img src="${CART_ICON_SRC}" alt="Keranjang">
                </button>
            </div>
        </div>
    `;
}

function setupHoverDropdown() {
    const wrap = document.getElementById("profileDropdownWrap");
    const backdrop = document.getElementById("navBackdrop");
    const btnLogout = document.getElementById("btnLogout");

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

    if (btnLogout) {
        btnLogout.addEventListener("click", () => {
            syncActiveAccountData();
            localStorage.removeItem("bagmade_active_user");
            localStorage.removeItem("bagmade_cart");
            localStorage.removeItem("bagmade_transactions");
            localStorage.removeItem("bagmade_shipping_address");
            localStorage.removeItem("bagmade_checkout_items");
        });
    }
}

function syncProfileAvatar() {
    const topAvatar = document.getElementById("navAvatarTop");
    const dropdownAvatar = document.getElementById("navAvatarDropdown");
    if (!topAvatar || !dropdownAvatar) return;

    const applyAvatar = () => {
        let avatarSrc = DEFAULT_AVATAR;
        const parsed = parseJsonObject(localStorage.getItem("bagmade_active_user"));
        if (parsed && parsed.avatar && String(parsed.avatar).trim()) {
            avatarSrc = String(parsed.avatar).trim();
        }

        if (topAvatar.getAttribute("src") !== avatarSrc) {
            topAvatar.setAttribute("src", avatarSrc);
        }
        if (dropdownAvatar.getAttribute("src") !== avatarSrc) {
            dropdownAvatar.setAttribute("src", avatarSrc);
        }
    };

    applyAvatar();

    window.addEventListener("pageshow", applyAvatar);
    window.addEventListener("storage", function (e) {
        if (e.key === "bagmade_active_user") {
            applyAvatar();
        }
    });
}

function formatProfileName() {
    const shortUserEl = document.getElementById("navShortUser");
    const fullUserEl = document.getElementById("navFullUser");
    if (!shortUserEl || !fullUserEl) return;

    let fullName = fullUserEl.textContent.trim();
    const storedUser = localStorage.getItem("bagmade_active_user");

    if (storedUser) {
        const trimmed = storedUser.trim();
        if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
            const parsed = JSON.parse(trimmed);
            if (parsed && (parsed.username || parsed.name)) {
                fullName = String(parsed.username || parsed.name).trim();
            }
        } else if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
            const parsed = JSON.parse(trimmed);
            if (parsed && parsed.trim()) {
                fullName = parsed.trim();
            }
        } else if (trimmed) {
            fullName = trimmed;
        }
    }

    shortUserEl.textContent = fullName.length > 7
        ? fullName.slice(0, 7) + "..."
        : fullName;

    fullUserEl.textContent = fullName.length > 22
        ? fullName.slice(0, 22)
        : fullName;
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartBadge(false);
    setupHoverDropdown();
    syncProfileAvatar();
    formatProfileName();

    document.getElementById("subProductTitle").textContent = formatMax30Chars(activeProduct.name);
    document.getElementById("detailTitle").textContent = activeProduct.name;
    document.getElementById("miniProductTitle").textContent = activeProduct.name;
    document.getElementById("detailPrice").textContent = formatRpNoSpace(activeProduct.price);
    document.getElementById("detailStock").textContent = activeProduct.stock;
    document.getElementById("detailCat").textContent = activeProduct.category || "Tas Jinjing";

    const mainImg = document.getElementById("mainProductImg");
    const miniImg = document.getElementById("miniProductImg");
    const defaultMainSrc = (mainImg.getAttribute("src") || "").trim();
    const selectedImgSrc = (activeProduct.image || "").trim() || defaultMainSrc;

    mainImg.setAttribute("src", selectedImgSrc);
    mainImg.alt = activeProduct.name;
    miniImg.setAttribute("src", selectedImgSrc);
    miniImg.alt = activeProduct.name;

    updateQtyUI();

    document.getElementById("btnMinus").addEventListener("click", function () {
        if (currentQty > 1) {
            currentQty--;
            updateQtyUI();
        }
    });

    document.getElementById("btnPlus").addEventListener("click", function () {
        if (currentQty < activeProduct.stock) {
            currentQty++;
            updateQtyUI();
        }
    });

    const descContent = document.getElementById("descContent");
    const btnToggleDesc = document.getElementById("btnToggleDesc");

    btnToggleDesc.addEventListener("click", function () {
        const isCollapsed = descContent.classList.toggle("collapsed");
        this.textContent = isCollapsed ? "Lihat Selengkapnya" : "Lihat Lebih Sedikit";
    });

    const tabDetail = document.getElementById("tabDetail");
    const tabRekomendasi = document.getElementById("tabRekomendasi");
    const rekomendasiSection = document.getElementById("rekomendasiSection");

    tabDetail.addEventListener("click", function () {
        tabDetail.classList.add("active");
        tabRekomendasi.classList.remove("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    tabRekomendasi.addEventListener("click", function () {
        tabRekomendasi.classList.add("active");
        tabDetail.classList.remove("active");
        const yOffset = -135;
        const yPosition = rekomendasiSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: yPosition, behavior: "smooth" });
    });

    window.addEventListener("scroll", function () {
        const recRect = rekomendasiSection.getBoundingClientRect();
        const reachedBottom = (window.innerHeight + window.scrollY) >= (document.body.offsetHeight - 30);

        if (recRect.top <= 220 || reachedBottom) {
            tabRekomendasi.classList.add("active");
            tabDetail.classList.remove("active");
        } else {
            tabDetail.classList.add("active");
            tabRekomendasi.classList.remove("active");
        }
    });

    document.getElementById("btnAddCartDetail").addEventListener("click", function () {
        const cart = getCart();
        const existing = cart.find(c => c.id === activeProduct.id);
        if (existing) {
            existing.qty += currentQty;
            if (selectedImgSrc) existing.image = selectedImgSrc;
        } else {
            cart.push({ ...activeProduct, image: selectedImgSrc, qty: currentQty, checked: true });
        }
        localStorage.setItem("bagmade_cart", JSON.stringify(cart));
        syncActiveAccountData();

        const btn = this;
        btn.classList.add("added");
        btn.textContent = "✓ Ditambahkan";
        setTimeout(() => {
            btn.classList.remove("added");
            btn.textContent = "+ Keranjang";
        }, 900);

        updateCartBadge(true);
        showCartToast();
    });

    document.getElementById("btnBuyDetail").addEventListener("click", function () {
        proceedToCheckout([{ ...activeProduct, image: selectedImgSrc, qty: currentQty, note: "" }], "direct");
    });

    const searchInput = document.getElementById("searchInput");
    const detailMain = document.getElementById("detailMain");
    const subNavbar = document.getElementById("subNavbar");
    const searchSection = document.getElementById("searchSection");
    const searchGrid = document.getElementById("searchGrid");

    searchInput.addEventListener("input", function () {
        const keyword = this.value.trim().toLowerCase();
        if (!keyword) {
            detailMain.style.display = "block";
            subNavbar.style.display = "flex";
            searchSection.style.display = "none";
            return;
        }

        detailMain.style.display = "none";
        subNavbar.style.display = "none";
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
});