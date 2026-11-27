const DEFAULT_AVATAR = "C:\\Users\\ASUS\\Downloads\\562ebed9cd49b9a09baa35eddfe86b00.jpg";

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

let pendingCheckoutPayload = null;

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

function clearCartAddressErrors() {
    const ids = [
        "errCartLabelAlamat",
        "errCartRecipientName",
        "errCartPhone",
        "errCartStreetAddress",
        "errCartSubDistrict",
        "errCartCityProvincePostal"
    ];
    ids.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = "";
    });
}

function setupCartAddressModal() {
    if (!document.getElementById("bmCartAddrModalStyle")) {
        const style = document.createElement("style");
        style.id = "bmCartAddrModalStyle";
        style.textContent = `
            #addressModal {
                padding: 12px 16px !important;
            }
            #addressModal .modal-dialog {
                width: 100% !important;
                max-width: 465px !important;
                max-height: 94vh !important;
                overflow-y: auto !important;
                border-radius: 24px !important;
                padding: 18px 28px !important;
            }
            #addressModal .modal-dialog h2 {
                font-size: 20px !important;
                line-height: 1.2 !important;
                margin: 0 0 10px 0 !important;
            }
            #addressModal .modal-field {
                margin-bottom: 8px !important;
            }
            #addressModal .modal-field label {
                display: block !important;
                font-size: 13px !important;
                font-weight: 700 !important;
                line-height: 1.25 !important;
                margin-bottom: 4px !important;
                color: #111111 !important;
            }
            #addressModal .modal-field input {
                width: 100% !important;
                height: 36px !important;
                border: 1px solid #cccccc !important;
                border-radius: 12px !important;
                padding: 0 14px !important;
                font-size: 13.5px !important;
                outline: none !important;
                box-sizing: border-box !important;
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif !important;
            }
            #addressModal .modal-field input:focus {
                border-color: #612a05 !important;
            }
            #addressModal .modal-btns {
                margin-top: 14px !important;
                gap: 16px !important;
            }
            #addressModal .btn-modal-cancel,
            #addressModal .btn-modal-save {
                height: 40px !important;
                border-radius: 12px !important;
                font-size: 14.5px !important;
            }
            .bm-field-error {
                display: block;
                font-size: 11px;
                color: #c62828;
                margin-top: 2px;
                line-height: 1.2;
            }
            .bm-field-error:empty { display: none; }
        `;
        document.head.appendChild(style);
    }

    const addressModal = document.getElementById("addressModal");
    if (!addressModal) return;

    addressModal.innerHTML = `
        <div class="modal-dialog">
            <h2>Daftarkan Alamat</h2>
            <form id="addressForm" novalidate>
                <div class="modal-field">
                    <label for="labelAlamatInput">Label Alamat</label>
                    <input type="text" id="labelAlamatInput" placeholder="Contoh: Rumah">
                    <small class="bm-field-error" id="errCartLabelAlamat"></small>
                </div>
                <div class="modal-field">
                    <label for="recipientName">Nama Penerima</label>
                    <input type="text" id="recipientName" placeholder="Contoh: Finsya Bayu">
                    <small class="bm-field-error" id="errCartRecipientName"></small>
                </div>
                <div class="modal-field">
                    <label for="phoneInput">Nomor HP</label>
                    <input type="text" id="phoneInput" inputmode="numeric" placeholder="Contoh: 081234567890">
                    <small class="bm-field-error" id="errCartPhone"></small>
                </div>
                <div class="modal-field">
                    <label for="streetAddressInput">Alamat Jalan &amp; RT/RW</label>
                    <input type="text" id="streetAddressInput" placeholder="Contoh: Jl Merdeka No 10, RT 01, RW 02">
                    <small class="bm-field-error" id="errCartStreetAddress"></small>
                </div>
                <div class="modal-field">
                    <label for="subDistrictInput">Kelurahan &amp; Kecamatan</label>
                    <input type="text" id="subDistrictInput" placeholder="Contoh: Kebonsari, Sukun">
                    <small class="bm-field-error" id="errCartSubDistrict"></small>
                </div>
                <div class="modal-field">
                    <label for="cityProvincePostalInput">Kota, Provinsi &amp; Kode Pos</label>
                    <input type="text" id="cityProvincePostalInput" placeholder="Contoh: Kota Malang, Jawa Timur, 65147">
                    <small class="bm-field-error" id="errCartCityProvincePostal"></small>
                </div>
                <div class="modal-btns">
                    <button type="button" class="btn-modal-cancel" id="btnCancelModal">Batalkan</button>
                    <button type="submit" class="btn-modal-save">Simpan Alamat</button>
                </div>
            </form>
        </div>
    `;

    const fieldConfigs = [
        ["labelAlamatInput", "errCartLabelAlamat", validateLabelAlamat],
        ["recipientName", "errCartRecipientName", validateRecipientName],
        ["phoneInput", "errCartPhone", validatePhoneNumber],
        ["streetAddressInput", "errCartStreetAddress", validateStreetAddress],
        ["subDistrictInput", "errCartSubDistrict", validateSubDistrict],
        ["cityProvincePostalInput", "errCartCityProvincePostal", validateCityProvincePostal]
    ];

    fieldConfigs.forEach(([inputId, errId, validator]) => {
        const inputEl = document.getElementById(inputId);
        const errEl = document.getElementById(errId);
        if (!inputEl || !errEl) return;
        inputEl.addEventListener("input", function () {
            errEl.textContent = validator(this.value, true);
        });
    });

    document.getElementById("btnCancelModal").addEventListener("click", function () {
        addressModal.classList.remove("show");
        document.body.style.overflow = "";
        pendingCheckoutPayload = null;
    });

    document.getElementById("addressForm").addEventListener("submit", function (e) {
        e.preventDefault();
        clearCartAddressErrors();

        const labelAlamat = document.getElementById("labelAlamatInput").value;
        const recipientName = document.getElementById("recipientName").value;
        const phone = document.getElementById("phoneInput").value;
        const streetAddress = document.getElementById("streetAddressInput").value;
        const subDistrict = document.getElementById("subDistrictInput").value;
        const cityProvincePostal = document.getElementById("cityProvincePostalInput").value;

        const errLabel = validateLabelAlamat(labelAlamat, false);
        const errRecipient = validateRecipientName(recipientName, false);
        const errPhone = validatePhoneNumber(phone, false);
        const errStreet = validateStreetAddress(streetAddress, false);
        const errSubDistrict = validateSubDistrict(subDistrict, false);
        const errCityProvincePostal = validateCityProvincePostal(cityProvincePostal, false);

        document.getElementById("errCartLabelAlamat").textContent = errLabel;
        document.getElementById("errCartRecipientName").textContent = errRecipient;
        document.getElementById("errCartPhone").textContent = errPhone;
        document.getElementById("errCartStreetAddress").textContent = errStreet;
        document.getElementById("errCartSubDistrict").textContent = errSubDistrict;
        document.getElementById("errCartCityProvincePostal").textContent = errCityProvincePostal;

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

        addressModal.classList.remove("show");
        document.body.style.overflow = "";

        if (pendingCheckoutPayload) {
            localStorage.setItem("bagmade_checkout_items", JSON.stringify(pendingCheckoutPayload.items));
            localStorage.setItem("bagmade_checkout_source", pendingCheckoutPayload.source);
            pendingCheckoutPayload = null;
        } else {
            const checkedItems = getCartData().filter(item => item.checked).map(item => ({
                ...item,
                image: resolveCartItemImage(item),
                note: item.note || ""
            }));
            localStorage.setItem("bagmade_checkout_items", JSON.stringify(checkedItems));
            localStorage.setItem("bagmade_checkout_source", "cart");
        }

        window.location.href = "Pembayaran.html";
    });
}

function triggerCheckoutFlow(items, source) {
    if (hasRegisteredAddress()) {
        localStorage.setItem("bagmade_checkout_items", JSON.stringify(items));
        localStorage.setItem("bagmade_checkout_source", source);
        window.location.href = "Pembayaran.html";
        return;
    }

    pendingCheckoutPayload = { items, source };
    const addressModal = document.getElementById("addressModal");
    if (addressModal) {
        document.getElementById("labelAlamatInput").value = "";
        document.getElementById("recipientName").value = "";
        document.getElementById("phoneInput").value = getProfilePhone();
        document.getElementById("streetAddressInput").value = "";
        document.getElementById("subDistrictInput").value = "";
        document.getElementById("cityProvincePostalInput").value = "";
        clearCartAddressErrors();

        addressModal.classList.add("show");
        document.body.style.overflow = "hidden";
    }
}

function getItemStock(item) {
    const stock = Number(item.stock);
    return Number.isFinite(stock) && stock > 0 ? stock : 30;
}

function getCartData() {
    const raw = localStorage.getItem("bagmade_cart");
    if (raw === null) {
        localStorage.setItem("bagmade_cart", JSON.stringify([]));
        return [];
    }
    return parseJsonArray(raw);
}

function saveCartData(cart) {
    localStorage.setItem("bagmade_cart", JSON.stringify(cart));
    syncActiveAccountData();
}

function showCartToast(message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.innerHTML = `<span>&#10003;</span> <span>${message || "Berhasil ditambahkan ke keranjang!"}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
}

function resolveCartItemImage(item) {
    if (item.image && String(item.image).trim()) {
        return String(item.image).trim();
    }
    const recImg = document.querySelector(`#recGrid .h-catalog-item[data-id="${item.id}"] .h-card-img`);
    if (recImg && recImg.getAttribute("src")) {
        return recImg.getAttribute("src").trim();
    }
    const catalogProd = catalogSearchProducts.find(p => p.id === item.id);
    if (catalogProd && catalogProd.image) {
        return catalogProd.image;
    }
    return "";
}

function updateSummaryTotalOnly(cart) {
    const summaryTotal = document.getElementById("summaryTotal");
    const totalNominal = cart
        .filter(item => item.checked)
        .reduce((sum, item) => sum + item.price * item.qty, 0);
    summaryTotal.textContent = "Rp " + totalNominal.toLocaleString("id-ID");
}

function renderCart() {
    const cart = getCartData();
    const container = document.getElementById("cartItemsContainer");
    const selectAllCard = document.getElementById("selectAllCard");
    const emptyCartState = document.getElementById("emptyCartState");
    const checkAll = document.getElementById("checkAll");
    const totalCountText = document.getElementById("totalCountText");
    const btnDeleteSelected = document.getElementById("btnDeleteSelected");
    const summaryTotal = document.getElementById("summaryTotal");
    const btnCheckout = document.getElementById("btnCheckout");
    const cartBadge = document.getElementById("cartBadge");

    totalCountText.textContent = `(${cart.length})`;
    if (cartBadge) cartBadge.textContent = cart.length;

    if (cart.length === 0) {
        selectAllCard.style.display = "none";
        container.style.display = "none";
        container.innerHTML = "";
        emptyCartState.style.display = "flex";
        summaryTotal.textContent = "-";
        btnCheckout.disabled = true;
        btnCheckout.classList.add("disabled");
        return;
    }

    selectAllCard.style.display = "flex";
    container.style.display = "flex";
    emptyCartState.style.display = "none";
    btnCheckout.disabled = false;
    btnCheckout.classList.remove("disabled");

    const anyChecked = cart.some(item => item.checked);
    const allChecked = cart.length > 0 && cart.every(item => item.checked);
    checkAll.checked = allChecked;
    btnDeleteSelected.style.display = anyChecked ? "inline-block" : "none";

    updateSummaryTotalOnly(cart);

    container.innerHTML = cart.map(item => {
        const maxStock = getItemStock(item);
        const itemImg = resolveCartItemImage(item);
        return `
            <div class="cart-card" onclick="openCartItemDetail(event, '${item.id}')">
                <div class="c-left">
                    <label class="brown-check">
                        <input type="checkbox" ${item.checked ? "checked" : ""} onchange="toggleItemCheck('${item.id}')">
                        <span class="check-box"></span>
                    </label>
                    <img class="c-img" src="${itemImg}" alt="${item.name}">
                    <div class="c-info">
                        <h3>${item.name}</h3>
                        <p>${item.variant || "Original"}</p>
                    </div>
                </div>

                <div class="c-right">
                    <span class="c-price">Rp${item.price.toLocaleString("id-ID")}</span>
                    <div class="c-actions">
                        <button type="button" class="btn-trash-icon" onclick="removeItem('${item.id}')" title="Hapus">
                            <img src="C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-26 091542.png" alt="Hapus">
                        </button>
                        <div class="c-qty-pill">
                            <button type="button" class="c-q-btn ${item.qty <= 1 ? "disabled" : ""}" onclick="changeQty('${item.id}', -1)">&minus;</button>
                            <input type="text" inputmode="numeric" class="c-q-input" value="${item.qty}" oninput="handleQtyInput(this, '${item.id}')" onblur="finalizeQtyInput(this, '${item.id}')" onkeydown="handleQtyKeydown(event, this)">
                            <button type="button" class="c-q-btn ${item.qty >= maxStock ? "disabled" : ""}" onclick="changeQty('${item.id}', 1)">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function openCartItemDetail(e, id) {
    if (e.target.closest(".brown-check") || e.target.closest(".c-actions")) return;
    const item = getCartData().find(c => c.id === id);
    if (!item) return;

    localStorage.setItem("bagmade_selected_product", JSON.stringify({
        ...item,
        stock: getItemStock(item),
        image: resolveCartItemImage(item)
    }));
    window.location.href = "Detail.html";
}

function toggleItemCheck(id) {
    const cart = getCartData();
    const item = cart.find(c => c.id === id);
    if (item) {
        item.checked = !item.checked;
        saveCartData(cart);
        renderCart();
    }
}

function changeQty(id, delta) {
    const cart = getCartData();
    const item = cart.find(c => c.id === id);
    if (!item) return;

    const maxStock = getItemStock(item);
    if (delta === -1 && item.qty <= 1) return;
    if (delta === 1 && item.qty >= maxStock) return;

    item.qty = Math.min(maxStock, Math.max(1, item.qty + delta));
    saveCartData(cart);
    renderCart();
}

function handleQtyInput(inputEl, id) {
    const cart = getCartData();
    const item = cart.find(c => c.id === id);
    if (!item) return;

    const maxStock = getItemStock(item);
    const digitsOnly = inputEl.value.replace(/[^0-9]/g, "");

    if (digitsOnly === "") {
        inputEl.value = "";
        return;
    }

    let val = parseInt(digitsOnly, 10);
    if (val > maxStock) val = maxStock;

    inputEl.value = String(val);

    if (val >= 1) {
        item.qty = val;
        saveCartData(cart);
        updateSummaryTotalOnly(cart);

        const pill = inputEl.closest(".c-qty-pill");
        if (pill) {
            const btns = pill.querySelectorAll(".c-q-btn");
            if (btns[0]) btns[0].classList.toggle("disabled", val <= 1);
            if (btns[1]) btns[1].classList.toggle("disabled", val >= maxStock);
        }
    }
}

function finalizeQtyInput(inputEl, id) {
    const cart = getCartData();
    const item = cart.find(c => c.id === id);
    if (!item) return;

    const maxStock = getItemStock(item);
    const digitsOnly = inputEl.value.replace(/[^0-9]/g, "");
    let val = parseInt(digitsOnly, 10);

    if (isNaN(val) || val < 1) val = 1;
    else if (val > maxStock) val = maxStock;

    item.qty = val;
    saveCartData(cart);
    renderCart();
}

function handleQtyKeydown(e, inputEl) {
    if (e.key === "Enter") {
        e.preventDefault();
        inputEl.blur();
    }
}

function removeItem(id) {
    const cart = getCartData().filter(c => c.id !== id);
    saveCartData(cart);
    renderCart();
}

function getRecProductFromDOM(id) {
    const card = document.querySelector(`#recGrid .h-catalog-item[data-id="${id}"]`);
    if (!card) return null;

    const imgEl = card.querySelector(".h-card-img");
    const titleEl = card.querySelector(".h-card-title");
    const rawSrc = imgEl ? imgEl.getAttribute("src") : "";

    return {
        id: card.dataset.id,
        name: card.dataset.name || (imgEl ? imgEl.alt : "") || (titleEl ? titleEl.textContent.trim() : ""),
        price: Number(card.dataset.price) || 0,
        stock: Number(card.dataset.stock) || 30,
        category: card.dataset.category || "",
        variant: card.dataset.variant || "",
        image: rawSrc ? rawSrc.trim() : ""
    };
}

function openRecDetail(id) {
    const product = getRecProductFromDOM(id);
    if (product) {
        localStorage.setItem("bagmade_selected_product", JSON.stringify(product));
        window.location.href = "Detail.html";
    }
}

function addRecToCart(btnEl, id) {
    const product = getRecProductFromDOM(id);
    if (!product) return;

    const cart = getCartData();
    const existing = cart.find(c => c.id === product.id);
    if (existing) {
        const maxStock = getItemStock(existing);
        existing.qty = Math.min(maxStock, existing.qty + 1);
        if (product.image) existing.image = product.image;
    } else {
        cart.push({ ...product, qty: 1, checked: true });
    }
    saveCartData(cart);

    btnEl.classList.add("added");
    setTimeout(() => btnEl.classList.remove("added"), 500);
    renderCart();
    showCartToast("Berhasil ditambahkan ke keranjang!");
}

function buyRecNow(id) {
    const product = getRecProductFromDOM(id);
    if (product) {
        triggerCheckoutFlow([{ ...product, qty: 1, note: "" }], "direct");
    }
}

function openSearchDetail(id) {
    const product = catalogSearchProducts.find(p => p.id === id);
    if (product) {
        localStorage.setItem("bagmade_selected_product", JSON.stringify(product));
        window.location.href = "Detail.html";
    }
}

function addSearchToCart(btnEl, id) {
    const product = catalogSearchProducts.find(p => p.id === id);
    if (!product) return;

    const cart = getCartData();
    const existing = cart.find(c => c.id === product.id);
    if (existing) {
        const maxStock = getItemStock(existing);
        existing.qty = Math.min(maxStock, existing.qty + 1);
        if (product.image) existing.image = product.image;
    } else {
        cart.push({ ...product, qty: 1, checked: true });
    }
    saveCartData(cart);

    btnEl.classList.add("added");
    setTimeout(() => btnEl.classList.remove("added"), 500);
    renderCart();
    showCartToast("Berhasil ditambahkan ke keranjang!");
}

function buySearchNow(id) {
    const product = catalogSearchProducts.find(p => p.id === id);
    if (product) {
        triggerCheckoutFlow([{ ...product, qty: 1, note: "" }], "direct");
    }
}

function createSearchCardHTML(item) {
    return `
        <div class="h-catalog-item" data-id="${item.id}">
            <div class="h-card-box" onclick="openSearchDetail('${item.id}')">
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
    document.body.style.backgroundColor = "#e8eef4";
    setupHoverDropdown();
    syncProfileAvatar();
    formatProfileName();
    setupCartAddressModal();
    renderCart();

    document.getElementById("checkAll").addEventListener("change", function () {
        const isChecked = this.checked;
        const cart = getCartData().map(item => ({ ...item, checked: isChecked }));
        saveCartData(cart);
        renderCart();
    });

    const deleteConfirmModal = document.getElementById("deleteConfirmModal");
    const deleteModalTitle = document.getElementById("deleteModalTitle");

    document.getElementById("btnDeleteSelected").addEventListener("click", function () {
        const checkedCount = getCartData().filter(item => item.checked).length;
        if (checkedCount === 0) return;
        deleteModalTitle.textContent = `Hapus ${checkedCount} produk?`;
        deleteConfirmModal.classList.add("show");
    });

    document.getElementById("btnCancelDelete").addEventListener("click", function () {
        deleteConfirmModal.classList.remove("show");
    });

    document.getElementById("btnConfirmDelete").addEventListener("click", function () {
        const cart = getCartData().filter(item => !item.checked);
        saveCartData(cart);
        deleteConfirmModal.classList.remove("show");
        renderCart();
    });

    const searchInput = document.getElementById("searchInput");
    const mainCartContent = document.getElementById("mainCartContent");
    const searchSection = document.getElementById("searchSection");
    const searchGrid = document.getElementById("searchGrid");

    const searchAncestors = [];
    let currentEl = searchSection ? searchSection.parentElement : null;
    while (currentEl && currentEl !== document.body && currentEl !== document.documentElement) {
        searchAncestors.push({
            el: currentEl,
            bg: currentEl.style.backgroundColor,
            padding: currentEl.style.padding,
            margin: currentEl.style.margin
        });
        currentEl = currentEl.parentElement;
    }

    searchInput.addEventListener("input", function () {
        const keyword = this.value.trim().toLowerCase();
        if (!keyword) {
            mainCartContent.style.display = "block";
            searchSection.style.display = "none";
            document.documentElement.style.backgroundColor = "#e8eef4";
            document.body.style.backgroundColor = "#e8eef4";
            searchAncestors.forEach(item => {
                item.el.style.backgroundColor = item.bg;
                item.el.style.padding = item.padding;
                item.el.style.margin = item.margin;
            });
            return;
        }

        mainCartContent.style.display = "none";
        searchSection.style.display = "block";
        document.documentElement.style.backgroundColor = "#ffffff";
        document.body.style.backgroundColor = "#ffffff";
        searchAncestors.forEach(item => {
            item.el.style.setProperty("background-color", "#ffffff", "important");
            item.el.style.setProperty("padding", "0px", "important");
            item.el.style.setProperty("margin", "0px", "important");
        });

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

    document.getElementById("btnCheckout").addEventListener("click", function () {
        if (this.disabled) return;
        const checkedItems = getCartData()
            .filter(item => item.checked)
            .map(item => ({
                ...item,
                image: resolveCartItemImage(item),
                note: item.note || ""
            }));
        if (checkedItems.length === 0) {
            alert("Pilih minimal 1 barang untuk Checkout!");
            return;
        }
        triggerCheckoutFlow(checkedItems, "cart");
    });
});