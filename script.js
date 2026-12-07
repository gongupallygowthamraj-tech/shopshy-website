
/* =================================
   SHOPSHY - PRODUCT INFORMATION
================================= */

const products = [

    {
        id: 1,
        name: "Everyday Oversized Tee",
        category: "Fashion",
        price: 599,
        oldPrice: 999,
        discount: "40% OFF",
        rating: "4.8",
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 2,
        name: "Classic Street Sneakers",
        category: "Fashion",
        price: 1499,
        oldPrice: 2199,
        discount: "32% OFF",
        rating: "4.7",
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 3,
        name: "Wireless Studio Headphones",
        category: "Electronics",
        price: 2299,
        oldPrice: 3499,
        discount: "34% OFF",
        rating: "4.9",
        tag: "TOP PICK",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 4,
        name: "Minimal Everyday Watch",
        category: "Accessories",
        price: 1899,
        oldPrice: 2799,
        discount: "32% OFF",
        rating: "4.6",
        tag: "JUST IN",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 5,
        name: "Urban Carry Backpack",
        category: "Accessories",
        price: 1299,
        oldPrice: 1899,
        discount: "31% OFF",
        rating: "4.7",
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 6,
        name: "Smart Fitness Band",
        category: "Electronics",
        price: 1799,
        oldPrice: 2499,
        discount: "28% OFF",
        rating: "4.5",
        tag: "SMART PICK",
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 7,
        name: "Soft Knit Weekend Hoodie",
        category: "Fashion",
        price: 1199,
        oldPrice: 1699,
        discount: "29% OFF",
        rating: "4.8",
        tag: "COMFY PICK",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 8,
        name: "Modern Table Lamp",
        category: "Home",
        price: 999,
        oldPrice: 1499,
        discount: "33% OFF",
        rating: "4.6",
        tag: "HOME FAVOURITE",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 9,
        name: "Portable Bluetooth Speaker",
        category: "Electronics",
        price: 1599,
        oldPrice: 2299,
        discount: "30% OFF",
        rating: "4.7",
        tag: "GREAT SOUND",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 10,
        name: "Everyday Crossbody Bag",
        category: "Accessories",
        price: 899,
        oldPrice: 1399,
        discount: "36% OFF",
        rating: "4.5",
        tag: "TRENDING",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 11,
        name: "Relaxed Fit Denim",
        category: "Fashion",
        price: 1399,
        oldPrice: 1999,
        discount: "30% OFF",
        rating: "4.6",
        tag: "NEW SEASON",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 12,
        name: "Ceramic Coffee Set",
        category: "Home",
        price: 749,
        oldPrice: 1099,
        discount: "32% OFF",
        rating: "4.8",
        tag: "HOME PICK",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80"
    }

];


/* =================================
   GET HTML ELEMENTS
================================= */

const productGrid = document.getElementById("productGrid");

const searchInput = document.getElementById("searchInput");

const filterTabs = document.getElementById("filterTabs");

const sortSelect = document.getElementById("sortSelect");

const emptyState = document.getElementById("emptyState");

const resultsLine = document.getElementById("resultsLine");

const cartDrawer = document.getElementById("cartDrawer");

const overlay = document.getElementById("overlay");

const cartItems = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");

const drawerCount = document.getElementById("drawerCount");

const cartSummary = document.getElementById("cartSummary");

const toast = document.getElementById("toast");


/* =================================
   VARIABLES
================================= */

let activeCategory = "All";

let searchTerm = "";

let cart = [];


/* =================================
   PRICE FORMAT
================================= */

function money(amount) {

    return "₹" + amount.toLocaleString("en-IN");

}


/* =================================
   DISPLAY PRODUCTS
================================= */

function renderProducts() {

    let visible = products.filter(product => {

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        const matchesSearch =
            `${product.name} ${product.category}`
            .toLowerCase()
            .includes(searchTerm);

        return matchesCategory && matchesSearch;

    });


    // Sort products by price

    if (sortSelect.value === "low") {

        visible.sort((a, b) => a.price - b.price);

    }

    if (sortSelect.value === "high") {

        visible.sort((a, b) => b.price - a.price);

    }


    // Display product cards

    productGrid.innerHTML = visible.map((product, index) => `

        <article class="product-card"
            style="animation-delay:${index * 35}ms">

            <div class="product-image-wrap">

                <img
                    class="product-image"
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="product-tag">
                    ${product.tag}
                </span>

                <button
                    class="quick-add"
                    data-add="${product.id}"
                >
                    + Add to cart
                </button>

            </div>

            <div class="product-info">

                <p class="product-category">
                    ${product.category}
                </p>

                <h3 class="product-name">
                    ${product.name}
                </h3>

                <div class="price-row">

                    <span class="price">
                        ${money(product.price)}
                    </span>

                    <span class="old-price">
                        ${money(product.oldPrice)}
                    </span>

                    <span class="discount">
                        ${product.discount}
                    </span>

                </div>

                <p class="rating">
                    <span>★</span>
                    ${product.rating}
                </p>

            </div>

        </article>

    `).join("");


    emptyState.hidden = visible.length !== 0;

    productGrid.hidden = visible.length === 0;

    resultsLine.textContent =
        `Showing ${visible.length} products`;

}


/* =================================
   CATEGORY FILTER
================================= */

function setCategory(category) {

    activeCategory = category;

    document.querySelectorAll(".filter-btn")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === category
            );

        });

    renderProducts();

}


filterTabs.addEventListener("click", event => {

    const button = event.target.closest("[data-filter]");

    if (button) {

        setCategory(button.dataset.filter);

    }

});


/* CATEGORY CARD CLICK */

document.querySelectorAll(
    "[data-category], [data-nav-category]"
).forEach(element => {

    element.addEventListener("click", () => {

        const category =
            element.dataset.category ||
            element.dataset.navCategory;

        setCategory(category);

        document.getElementById("products")
            .scrollIntoView({ behavior: "smooth" });

    });

});


/* =================================
   PRODUCT SEARCH
================================= */

document.getElementById("searchForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        searchTerm = searchInput.value
            .trim()
            .toLowerCase();

        renderProducts();

        document.getElementById("products")
            .scrollIntoView({ behavior: "smooth" });

    });


searchInput.addEventListener("input", () => {

    searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    renderProducts();

});


/* =================================
   SORT PRODUCTS
================================= */

sortSelect.addEventListener("change", renderProducts);


/* RESET FILTERS */

document.getElementById("resetFilters")
    .addEventListener("click", () => {

        searchInput.value = "";

        searchTerm = "";

        sortSelect.value = "featured";

        setCategory("All");

    });


/* =================================
   TOAST MESSAGE
================================= */

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {

        toast.classList.remove("show");

    }, 2200);

}


/* =================================
   ADD TO CART
================================= */

function addToCart(id) {

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity += 1;

    } else {

        cart.push({
            id: id,
            quantity: 1
        });

    }

    updateCart();

    showToast("Added to your cart");

}


productGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-add]");

    if (button) {

        addToCart(Number(button.dataset.add));

    }

});


/* =================================
   UPDATE SHOPPING CART
================================= */

function updateCart() {

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );


    const subtotal = cart.reduce((sum, item) => {

        const product = products.find(
            p => p.id === item.id
        );

        return sum + product.price * item.quantity;

    }, 0);


    cartCount.textContent = totalQuantity;

    drawerCount.textContent = `(${totalQuantity})`;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="cart-empty">

                <span>🛍</span>

                <h3>Your cart is waiting</h3>

                <p>Looks like you haven't added anything yet.</p>

                <button class="btn btn-dark" id="continueShopping">
                    Start exploring
                </button>

            </div>

        `;

        cartSummary.hidden = true;

        return;

    }


    cartItems.innerHTML = cart.map(item => {

        const product = products.find(
            p => p.id === item.id
        );

        return `

            <div class="cart-row">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div>

                    <h4>${product.name}</h4>

                    <p>${money(product.price)}</p>

                    <div class="quantity">

                        <button
                            data-quantity="${product.id}"
                            data-change="-1"
                        >
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            data-quantity="${product.id}"
                            data-change="1"
                        >
                            +
                        </button>

                    </div>

                </div>

                <button
                    class="remove-item"
                    data-remove="${product.id}"
                >
                    Remove
                </button>

            </div>

        `;

    }).join("");


    document.getElementById("cartSubtotal")
        .textContent = money(subtotal);

    cartSummary.hidden = false;

}


/* =================================
   CHANGE QUANTITY / REMOVE ITEM
================================= */

cartItems.addEventListener("click", event => {

    const quantityButton =
        event.target.closest("[data-quantity]");

    const removeButton =
        event.target.closest("[data-remove]");

    const continueButton =
        event.target.closest("#continueShopping");


    if (quantityButton) {

        const id = Number(quantityButton.dataset.quantity);

        const item = cart.find(entry => entry.id === id);

        item.quantity += Number(quantityButton.dataset.change);

        if (item.quantity <= 0) {

            cart = cart.filter(entry => entry.id !== id);

        }

        updateCart();

    }


    if (removeButton) {

        cart = cart.filter(
            item => item.id !== Number(removeButton.dataset.remove)
        );

        updateCart();

        showToast("Item removed");

    }


    if (continueButton) {

        closeCart();

    }

});


/* =================================
   OPEN AND CLOSE CART
================================= */

function openCart() {

    cartDrawer.classList.add("open");

    overlay.classList.add("show");

    document.body.style.overflow = "hidden";

}


function closeCart() {

    cartDrawer.classList.remove("open");

    overlay.classList.remove("show");

    document.body.style.overflow = "";

}


document.getElementById("openCart")
    .addEventListener("click", openCart);


document.getElementById("closeCart")
    .addEventListener("click", closeCart);


overlay.addEventListener("click", closeCart);


document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeCart();

    }

});


/* =================================
   CHECKOUT DEMO
================================= */

document.getElementById("checkoutBtn")
    .addEventListener("click", () => {

        showToast(
            "Demo checkout — no real payment is processed."
        );

    });


/* =================================
   NEWSLETTER DEMO
================================= */

document.getElementById("newsletterForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        document.getElementById("newsletterMessage")
            .textContent =
            "Thanks for joining the SHOPSHY demo!";

        document.getElementById("emailInput").value = "";

    });


/* =================================
   SCROLL REVEAL ANIMATION
================================= */

const revealObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


document.querySelectorAll(".reveal").forEach(element => {

    revealObserver.observe(element);

});


/* =================================
   INITIALIZE WEBSITE
================================= */

renderProducts();

updateCart();
