const DETAIL_TARGET = "Katalog.html";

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

function getCardImageSrc(id) {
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

function requireLogin(e) {
    if (e) e.preventDefault();
    const modal = document.getElementById("loginPromptModal");
    if (modal) {
        modal.classList.add("show");
        document.body.style.overflow = "hidden";
    }
}

function closeLoginModal() {
    const modal = document.getElementById("loginPromptModal");
    if (modal) {
        modal.classList.remove("show");
        document.body.style.overflow = "";
    }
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
                <button type="button" class="btn-v-buy" onclick="event.stopPropagation(); requireLogin(event)">Beli Sekarang</button>
                <button type="button" class="btn-v-cart" onclick="event.stopPropagation(); requireLogin(event)" title="Tambah ke Keranjang">${CART_IMG_ICON}</button>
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

document.addEventListener("DOMContentLoaded", function () {
    collectHtmlCards();
    renderCatalog();

    document.getElementById("navCartBtnGuest").addEventListener("click", requireLogin);
    document.getElementById("btnLaterModal").addEventListener("click", closeLoginModal);
    document.getElementById("btnGoLoginModal").addEventListener("click", function () {
        document.body.style.overflow = "";
        window.location.href = "Login.html";
    });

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