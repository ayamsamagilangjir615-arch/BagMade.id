const DETAIL_TARGET = "Detail.html";
const DEFAULT_AVATAR = "C:\\Users\\ASUS\\Downloads\\562ebed9cd49b9a09baa35eddfe86b00.jpg";

const categories = ["Tas Jinjing", "Tas Selempang", "Tas Tangan", "Tas Rajut"];
const seriesModels = [
    "Unisex Duffle Bag Design", "Classic Leather Edition", "Casual Travel Series",
    "Minimalist Daily Carry", "Vintage Handcrafted", "Urban Signature Style",
    "Premium Eco Canvas", "Modern Chic Collection", "Heritage Woven Edition", "Executive Tote Series"
];
const colors = ["Hitam", "Abu-Abu", "Merah", "Cream", "Hijau Tua", "Beige", "Cokelat", "Silver", "Merah Muda", "Navy"];

const CART_IMG_ICON = `<img src="C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 212137.png" alt="Keranjang">`;

const allCatalogProducts = [];
categories.forEach((cat, catIdx) => {
    for (let page = 1; page <= 4; page++) {
        for (let i = 1; i <= 10; i++) {
            const globalIdx = catIdx * 40 + (page - 1) * 10 + i;
            const page1Idx = catIdx * 40 + i;
            const isFirstPageDefault = (catIdx === 0 && page === 1);

            allCatalogProducts.push({
                id: `prod_${globalIdx}`,
                page1Id: `prod_${page1Idx}`,
                category: cat,
                page: page,
                name: `${cat} ${seriesModels[i - 1]} - Seri ${page}.${i} (${colors[i - 1]})`,
                displayTitle: isFirstPageDefault
                    ? `Tas Jinjing Unisex Duffle Bag Design.....`
                    : `${cat} ${seriesModels[i - 1]} H${page}-${i}.....`,
                price: isFirstPageDefault ? 299000 : 299000 + ((page - 1) * 15000) + (catIdx * 10000),
                stock: isFirstPageDefault ? 30 : 30 - ((page + i) % 10),
                variant: colors[i - 1]
            });
        }
    }
});

const htmlCardsMap = new Map();
const htmlImagesMap = new Map();
let currentCategory = "Tas Jinjing";
let currentPage = 1;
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

function collectHtmlCards() {
    document.querySelectorAll("#productGrid .v-card[data-id]").forEach(card => {
        const id = card.dataset.id;
        htmlCardsMap.set(id, card.outerHTML);

        const img = card.querySelector(".v-img-holder img");
        if (img && img.getAttribute("src")) {
            htmlImagesMap.set(id, img.getAttribute("src").trim());
        }
    });
}

function getCardImageSrc(id, triggerEl = null) {
    if (triggerEl) {
        const card = triggerEl.closest(".v-card");
        const img = card ? card.querySelector(".v-img-holder img") : null;
        if (img && img.getAttribute("src")) {
            return img.getAttribute("src").trim();
        }
    }
    const renderedImg = document.querySelector(`.v-card[data-id="${id}"] .v-img-holder img`);
    if (renderedImg && renderedImg.getAttribute("src")) {
        return renderedImg.getAttribute("src").trim();
    }
    if (htmlImagesMap.has(id)) {
        return htmlImagesMap.get(id);
    }
    const product = allCatalogProducts.find(p => p.id === id);
    if (product && htmlImagesMap.has(product.page1Id)) {
        return htmlImagesMap.get(product.page1Id);
    }
    return "";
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

function createProductCard(item) {
    if (htmlCardsMap.has(item.id)) {
        return htmlCardsMap.get(item.id);
    }

    const imgSrc = htmlImagesMap.get(item.page1Id) || "";

    return `
        <div class="v-card" data-id="${item.id}" onclick="goToDetail('${item.id}')">
            <div>
                <div class="v-img-holder">
                    <img src="${imgSrc}" alt="${item.name}">
                </div>
                <p class="v-title">${item.displayTitle}</p>
                <div class="v-meta">
                    <span>Rp ${item.price.toLocaleString("id-ID")}</span>
                    <span>Stok : ${item.stock}</span>
                </div>
            </div>
            <div class="v-actions">
                <button type="button" class="btn-v-buy" onclick="event.stopPropagation(); buyDirect('${item.id}')">Beli Sekarang</button>
                <button type="button" class="btn-v-cart" onclick="event.stopPropagation(); addProductToCart(this, '${item.id}')" title="Tambah ke Keranjang">${CART_IMG_ICON}</button>
            </div>
        </div>
    `;
}

function renderCatalog() {
    const productGrid = document.getElementById("productGrid");
    const pageInfo = document.getElementById("pageInfo");
    const paginationBar = document.getElementById("paginationBar");
    const keyword = document.getElementById("searchInput").value.trim().toLowerCase();

    if (keyword) {
        paginationBar.style.display = "none";
        const words = keyword.split(/\s+/);
        const matched = allCatalogProducts.filter(p => {
            const searchableText = `${p.name} ${p.category} ${p.variant} ${p.displayTitle}`.toLowerCase();
            return words.every(w => searchableText.includes(w));
        });

        if (matched.length === 0) {
            productGrid.innerHTML = `<div class="not-found-box">Produk tidak ditemukan</div>`;
            return;
        }
        productGrid.innerHTML = matched.slice(0, 15).map(createProductCard).join("");
        return;
    }

    paginationBar.style.display = "flex";
    const items = allCatalogProducts.filter(
        p => p.category === currentCategory && p.page === currentPage
    );

    const startNum = (currentPage - 1) * 10 + 1;
    const endNum = currentPage * 10;
    pageInfo.textContent = `Menampilkan ${startNum}-${endNum} dari 40 Produk`;

    productGrid.innerHTML = items.map(createProductCard).join("");

    document.querySelectorAll(".pg-num").forEach(btn => {
        btn.classList.toggle("active", Number(btn.dataset.page) === currentPage);
    });
}

function goToDetail(id) {
    const item = allCatalogProducts.find(p => p.id === id);
    if (item) {
        const imgSrc = getCardImageSrc(id);
        localStorage.setItem("bagmade_selected_product", JSON.stringify({ ...item, image: imgSrc }));
        window.location.href = DETAIL_TARGET;
    }
}

function addProductToCart(btnEl, id) {
    const item = allCatalogProducts.find(p => p.id === id);
    if (!item) return;

    const imgSrc = getCardImageSrc(id, btnEl);
    const cart = getCart();
    const found = cart.find(c => c.id === item.id);
    if (found) {
        found.qty += 1;
        if (imgSrc) found.image = imgSrc;
    } else {
        cart.push({ ...item, image: imgSrc, qty: 1, checked: true });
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

function buyDirect(id) {
    const item = allCatalogProducts.find(p => p.id === id);
    if (item) {
        const imgSrc = getCardImageSrc(id);
        proceedToCheckout([{ ...item, image: imgSrc, qty: 1, note: "" }], "direct");
    }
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
    collectHtmlCards();
    updateCartBadge(false);
    setupHoverDropdown();
    syncProfileAvatar();
    formatProfileName();
    renderCatalog();

    document.querySelectorAll(".cat-pill").forEach(btn => {
        btn.addEventListener("click", function () {
            document.getElementById("searchInput").value = "";
            document.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            currentCategory = this.dataset.category;
            currentPage = 1;
            renderCatalog();
        });
    });

    document.querySelectorAll(".pg-num").forEach(btn => {
        btn.addEventListener("click", function () {
            currentPage = Number(this.dataset.page);
            renderCatalog();
        });
    });

    document.getElementById("prevPage").addEventListener("click", function () {
        if (currentPage > 1) {
            currentPage--;
            renderCatalog();
        }
    });

    document.getElementById("nextPage").addEventListener("click", function () {
        if (currentPage < 4) {
            currentPage++;
            renderCatalog();
        }
    });

    document.getElementById("searchInput").addEventListener("input", renderCatalog);
});