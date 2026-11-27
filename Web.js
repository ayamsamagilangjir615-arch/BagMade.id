const DETAIL_PAGE = "Katalog.html";

const homeProducts = {
    terlaris: [
        { id: "h1", name: "Tas Tangan Wanita Kulit Asli, Model Elegan Beige", price: 299000, stock: 30, category: "Tas Tangan", variant: "Beige" },
        { id: "h2", name: "Tas Tangan Wanita Kulit Asli, Model Elegan Silver", price: 299000, stock: 30, category: "Tas Tangan", variant: "Silver" },
        { id: "h3", name: "Tas Tangan Wanita Kulit Asli, Model Elegan Putih Rajut", price: 299000, stock: 30, category: "Tas Rajut", variant: "Putih" }
    ],
    terbaru: [
        { id: "h4", name: "Tas Tangan Wanita Kulit Asli, Model Elegan Cream", price: 299000, stock: 30, category: "Tas Tangan", variant: "Cream" },
        { id: "h5", name: "Tas Tangan Wanita Kulit Asli, Model Elegan Hitam", price: 299000, stock: 30, category: "Tas Tangan", variant: "Hitam" },
        { id: "h6", name: "Tas Tangan Wanita Kulit Asli, Model Elegan Putih", price: 299000, stock: 30, category: "Tas Selempang", variant: "Putih" }
    ],
    terbatas: [
        { id: "h7", name: "Tas Tangan Wanita Kulit Asli, Model Elegan Bunga Pink", price: 299000, stock: 30, category: "Tas Rajut", variant: "Merah Muda" },
        { id: "h8", name: "Tas Tangan Wanita Kulit Asli, Model Elegan Merah", price: 299000, stock: 30, category: "Tas Rajut", variant: "Merah" },
        { id: "h9", name: "Tas Tangan Wanita Kulit Asli, Model Elegan Motif Bunga", price: 299000, stock: 30, category: "Tas Rajut", variant: "Motif" }
    ]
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

function initHeroSlider() {
    const track = document.getElementById("heroSliderTrack");
    const prevBtn = document.getElementById("heroPrevBtn");
    const nextBtn = document.getElementById("heroNextBtn");
    const dots = Array.from(document.querySelectorAll(".hero-dot"));
    if (!track) return;

    const slides = track.querySelectorAll(".hero-slide");
    const totalSlides = slides.length;
    if (totalSlides <= 1) return;

    let currentSlide = 0;
    let sliderTimer = null;

    function updateSlide(index) {
        currentSlide = (index + totalSlides) % totalSlides;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
        });
    }

    function startAutoSlide() {
        if (sliderTimer) clearInterval(sliderTimer);
        sliderTimer = setInterval(function () {
            updateSlide(currentSlide + 1);
        }, 7000);
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", function () {
            updateSlide(currentSlide - 1);
            startAutoSlide();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", function () {
            updateSlide(currentSlide + 1);
            startAutoSlide();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", function () {
            updateSlide(index);
            startAutoSlide();
        });
    });

    updateSlide(0);
    startAutoSlide();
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

function getAllHomeProducts() {
    return [...homeProducts.terlaris, ...homeProducts.terbaru, ...homeProducts.terbatas];
}

function getHomeCardElement(id) {
    const byDataId = document.querySelector(`#mainContent .h-catalog-item[data-id="${id}"]`);
    if (byDataId) return byDataId;
    const box = document.querySelector(`#mainContent .h-card-box[onclick*="openDetail('${id}')"]`);
    return box ? box.closest(".h-catalog-item") : null;
}

function getHomeCardImage(id) {
    const card = getHomeCardElement(id);
    if (card) {
        const imgEl = card.querySelector(".h-card-img");
        if (imgEl && imgEl.getAttribute("src")) {
            return imgEl.getAttribute("src").trim();
        }
    }
    const fromCatalog = catalogSearchProducts.find(p => p.id === id);
    if (fromCatalog && fromCatalog.image) {
        return fromCatalog.image;
    }
    return "";
}

function findAnyProductById(id) {
    const homeItem = getAllHomeProducts().find(p => p.id === id);
    if (homeItem) return homeItem;
    return catalogSearchProducts.find(p => p.id === id) || null;
}

function openDetail(id) {
    const product = findAnyProductById(id);
    if (product) {
        const imgSrc = getHomeCardImage(id);
        localStorage.setItem("bagmade_selected_product", JSON.stringify({ ...product, image: imgSrc }));
        window.location.href = DETAIL_PAGE;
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
                <button type="button" class="btn-h-buy" onclick="requireLogin(event)">Beli Sekarang</button>
                <button type="button" class="btn-h-cart" onclick="requireLogin(event)" title="Tambah ke Keranjang">
                    <img src="${CART_ICON_SRC}" alt="Keranjang">
                </button>
            </div>
        </div>
    `;
}

document.addEventListener("DOMContentLoaded", function () {
    initHeroSlider();

    document.getElementById("navCartBtnGuest").addEventListener("click", requireLogin);
    document.getElementById("btnLaterModal").addEventListener("click", closeLoginModal);
    document.getElementById("btnGoLoginModal").addEventListener("click", function () {
        document.body.style.overflow = "";
        window.location.href = "Login.html";
    });

    document.getElementById("btnExplore").addEventListener("click", function () {
        const banner = document.querySelector(".hero-banner");
        const navbar = document.querySelector(".navbar");
        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        const targetY = banner.getBoundingClientRect().bottom + window.scrollY - navbarHeight;

        window.scrollTo({
            top: targetY,
            behavior: "smooth"
        });
    });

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
});