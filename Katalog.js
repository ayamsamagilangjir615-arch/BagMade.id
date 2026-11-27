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

let activeProduct = parseJsonObject(localStorage.getItem("bagmade_selected_product")) || defaultDetailProduct;
let currentQty = 1;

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
        window.location.href = "Katalog.html";
    }
}

function selectSearchProduct(id) {
    const prod = catalogSearchProducts.find(p => p.id === id);
    if (prod) {
        localStorage.setItem("bagmade_selected_product", JSON.stringify(prod));
        window.location.href = "Katalog.html";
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
                <button type="button" class="btn-h-buy" onclick="requireLogin(event)">Beli Sekarang</button>
                <button type="button" class="btn-h-cart" onclick="requireLogin(event)" title="Tambah ke Keranjang">
                    <img src="${CART_ICON_SRC}" alt="Keranjang">
                </button>
            </div>
        </div>
    `;
}

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("navCartBtnGuest").addEventListener("click", requireLogin);
    document.getElementById("btnLaterModal").addEventListener("click", closeLoginModal);
    document.getElementById("btnGoLoginModal").addEventListener("click", function () {
        document.body.style.overflow = "";
        window.location.href = "Login.html";
    });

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

    document.getElementById("btnAddCartDetail").addEventListener("click", requireLogin);
    document.getElementById("btnBuyDetail").addEventListener("click", requireLogin);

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
            searchGrid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 50px; font-size: 17px; font-weight: 600; color: #777;">Produk tidak ditemukan</div>`;
        } else {
            searchGrid.innerHTML = filtered.slice(0, 18).map(createSearchCardHTML).join("");
        }
    });
});