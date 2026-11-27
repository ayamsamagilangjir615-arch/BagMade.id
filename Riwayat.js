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

const homeAndRecImages = {
    h1: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214806.png",
    h2: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214701.png",
    h3: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214554.png",
    h4: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214926.png",
    h5: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214938.png",
    h6: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214947.png",
    h7: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214958.png",
    h8: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 215008.png",
    h9: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 215016.png",
    rec1: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214806.png",
    rec2: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214701.png",
    rec3: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214554.png",
    rec4: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214926.png",
    rec5: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214938.png",
    rec6: "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 214947.png"
};

const CART_ICON_SRC = "C:\\Users\\ASUS\\Pictures\\Screenshots\\Screenshot 2026-11-25 212137.png";
const TRX_BAG_ICON_SRC = "C:\\Users\\ASUS\\Downloads\\—Pngtree—vector shopping bag icon_4869075.png";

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

let activeStatusFilter = "Semua";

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

function getTransactions() {
    const raw = localStorage.getItem("bagmade_transactions");
    if (raw === null) {
        localStorage.setItem("bagmade_transactions", JSON.stringify([]));
        return [];
    }
    return parseJsonArray(raw);
}

function resolveTransactionImage(item) {
    if (item && item.image && String(item.image).trim()) {
        return String(item.image).trim();
    }

    if (item && item.productId) {
        if (homeAndRecImages[item.productId]) {
            return homeAndRecImages[item.productId];
        }
        const fromCatalog = catalogSearchProducts.find(p => p.id === item.productId);
        if (fromCatalog && fromCatalog.image) return fromCatalog.image;
    }

    const cart = parseJsonArray(localStorage.getItem("bagmade_cart"));
    const fromCart = cart.find(c =>
        ((item.productId && c.id === item.productId) || c.name === item.name) &&
        c.image && String(c.image).trim()
    );
    if (fromCart) return String(fromCart.image).trim();

    return "";
}

function getStatusClass(status) {
    switch (status) {
        case "Kontrol Kualitas": return "status-kontrol-kualitas";
        case "Dikirim": return "status-dikirim";
        case "Pengemasan": return "status-pengemasan";
        case "Proses": return "status-proses";
        case "Diterima": return "status-diterima";
        default: return "status-proses";
    }
}

function renderTransactions() {
    const container = document.getElementById("transactionListContainer");
    const allTrx = getTransactions();

    if (allTrx.length === 0) {
        container.innerHTML = `<div class="empty-trx">Belum ada riwayat transaksi</div>`;
        return;
    }

    const filtered = allTrx.filter(item =>
        activeStatusFilter === "Semua" || item.status === activeStatusFilter
    );

    if (filtered.length === 0) {
        container.innerHTML = `<div class="empty-trx">Belum ada pesanan dengan status ini</div>`;
        return;
    }

    container.innerHTML = filtered.map(item => {
        const trxImg = resolveTransactionImage(item);
        return `
            <div class="trx-card">
                <div class="trx-card-header">
                    <div class="trx-date-left">
                        <img src="${TRX_BAG_ICON_SRC}" alt="Transaksi" style="width:20px;height:20px;object-fit:contain;display:block;flex-shrink:0;">
                        <span>${item.date}</span>
                    </div>
                    <div class="trx-code-right">${item.code}</div>
                </div>

                <div class="trx-card-body">
                    <div class="trx-prod-col">
                        <img class="trx-img-box" src="${trxImg}" alt="${item.name}">
                        <div class="trx-prod-details">
                            <h3>${item.name}</h3>
                            <p>${item.qty} Barang x Rp ${item.price.toLocaleString("id-ID")}</p>
                        </div>
                    </div>

                    <div class="trx-method-col">
                        <span>Metode Pembayaran</span>
                        <strong>${item.method}</strong>
                    </div>

                    <div class="trx-status-col">
                        <div class="status-badge ${getStatusClass(item.status)}">${item.status}</div>
                    </div>
                </div>
            </div>
        `;
    }).join("");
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

function loadCartBadge(animate = false) {
    const cart = parseJsonArray(localStorage.getItem("bagmade_cart"));
    const badge = document.getElementById("cartBadge");
    const cartBtn = document.getElementById("navCartBtn");
    if (badge) badge.textContent = cart.length;
    if (animate && cartBtn) {
        cartBtn.classList.remove("bump");
        void cartBtn.offsetWidth;
        cartBtn.classList.add("bump");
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

    const cart = parseJsonArray(localStorage.getItem("bagmade_cart"));
    const existing = cart.find(c => c.id === product.id);
    if (existing) {
        existing.qty += 1;
        if (product.image) existing.image = product.image;
    } else {
        cart.push({ ...product, qty: 1, checked: true });
    }
    localStorage.setItem("bagmade_cart", JSON.stringify(cart));
    syncActiveAccountData();

    btnEl.classList.add("added");
    setTimeout(() => btnEl.classList.remove("added"), 500);
    loadCartBadge(true);
    showCartToast("Berhasil ditambahkan ke keranjang!");
}

function buySearchNow(id) {
    const product = catalogSearchProducts.find(p => p.id === id);
    if (product) {
        localStorage.setItem("bagmade_checkout_items", JSON.stringify([{ ...product, qty: 1, note: "" }]));
        localStorage.setItem("bagmade_checkout_source", "direct");
        window.location.href = "Pembayaran.html";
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
                <button type="button" class="btn-h-cart" onclick="addSearchToCart(this, '${item.id}')" title="Tambah ke Keranjang" style="width:38px;height:36px;background-color:#ffffff;border:1px solid #a87e58;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;">
                    <img src="${CART_ICON_SRC}" alt="Keranjang" style="width:20px;height:20px;object-fit:contain;">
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
    setupHoverDropdown();
    syncProfileAvatar();
    formatProfileName();
    loadCartBadge(false);
    renderTransactions();

    document.querySelectorAll(".status-pill").forEach(btn => {
        btn.addEventListener("click", function () {
            document.querySelectorAll(".status-pill").forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            activeStatusFilter = this.dataset.status;
            renderTransactions();
        });
    });

    const searchInput = document.getElementById("searchInput");
    const mainHistoryContent = document.getElementById("mainHistoryContent");
    const searchSection = document.getElementById("searchSection");
    const searchGrid = document.getElementById("searchGrid");

    const originalHtmlBg = document.documentElement.style.backgroundColor;
    const originalBodyBg = document.body.style.backgroundColor;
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
            mainHistoryContent.style.display = "block";
            searchSection.style.display = "none";
            document.documentElement.style.backgroundColor = originalHtmlBg;
            document.body.style.backgroundColor = originalBodyBg;
            searchAncestors.forEach(item => {
                item.el.style.backgroundColor = item.bg;
                item.el.style.padding = item.padding;
                item.el.style.margin = item.margin;
            });
            return;
        }

        mainHistoryContent.style.display = "none";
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
});