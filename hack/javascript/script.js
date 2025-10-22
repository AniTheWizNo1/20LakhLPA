const stallData = [
    {
        name: "Bao Brothers",
        cuisine: "Asian Street Food",
        rating: 4.8,
        wait: 6,
        prep: "Steamed fresh every 12 minutes",
        tags: ["handmade", "popular", "late-night"]
    },
    {
        name: "Bombay Bodega",
        cuisine: "Indian Tapas",
        rating: 4.6,
        wait: 8,
        prep: "Tawa specials flipping non-stop",
        tags: ["spicy", "regional", "chef's table"]
    },
    {
        name: "Dolce Swirl",
        cuisine: "Gelato & Dessert Lab",
        rating: 4.9,
        wait: 3,
        prep: "Liquid nitrogen-churned scoops",
        tags: ["sweet", "family", "seasonal"]
    },
    {
        name: "Sunburn Coffee",
        cuisine: "Specialty Brews",
        rating: 4.7,
        wait: 4,
        prep: "Micro-lot beans roasted onsite",
        tags: ["third wave", "all-day", "grab & go"]
    },
    {
        name: "Mediterraneo",
        cuisine: "Mediterranean Bowls",
        rating: 4.5,
        wait: 7,
        prep: "Pita baked at 350°C stone ovens",
        tags: ["protein", "gluten-optional", "fresh"]
    },
    {
        name: "Seoul Fired",
        cuisine: "Korean Grill",
        rating: 4.6,
        wait: 9,
        prep: "Double-fried for maximum crunch",
        tags: ["bold", "crunch", "crowd-fave"]
    }
];

const menuItems = [
    {
        id: "bao-combo",
        name: "Truffle Shiitake Bao",
        stall: "Bao Brothers",
        category: "signature",
        price: 289,
        description: "Cloud-soft bao stuffed with truffle glaze, shiitake, and crunchy scallions.",
        tags: ["vegetarian", "umami"]
    },
    {
        id: "bao-bowl",
        name: "Gochujang Noodle Bowl",
        stall: "Seoul Fired",
        category: "comfort",
        price: 259,
        description: "Wok-tossed udon with smoky gochujang sauce, sesame and pickled greens.",
        tags: ["spicy", "hearty"]
    },
    {
        id: "bodega-chaat",
        name: "Deconstructed Pani Puri",
        stall: "Bombay Bodega",
        category: "signature",
        price: 199,
        description: "Tangy tamarind spheres with chilled mint espuma and potato crumble.",
        tags: ["crowd pleaser", "gluten-free"]
    },
    {
        id: "mediterraneo-bowl",
        name: "Halloumi Power Bowl",
        stall: "Mediterraneo",
        category: "plant",
        price: 279,
        description: "Charred halloumi, sumac-roasted veggies, quinoa, and citrus tahini.",
        tags: ["high protein", "fresh"]
    },
    {
        id: "dolce-gelato",
        name: "Mango Lassi Gelato",
        stall: "Dolce Swirl",
        category: "dessert",
        price: 169,
        description: "Farm mangoes blended with hung curd for a creamy tropical scoop.",
        tags: ["seasonal", "cooling"]
    },
    {
        id: "sunburn-brew",
        name: "Citrus Foam Cold Brew",
        stall: "Sunburn Coffee",
        category: "beverage",
        price: 149,
        description: "Slow steeped cold brew topped with tangy citrus air and vanilla smoke.",
        tags: ["caffeinated", "refreshing"]
    },
    {
        id: "bao-taco",
        name: "Szechuan Paneer Taco",
        stall: "Bao Brothers",
        category: "comfort",
        price: 229,
        description: "Bao shell taco with charred paneer, peanut crumble and chilli oil.",
        tags: ["fusion", "crunch"]
    },
    {
        id: "bodega-roll",
        name: "Tandoori Jackfruit Roll",
        stall: "Bombay Bodega",
        category: "plant",
        price: 219,
        description: "Slow-cooked jackfruit, kachumber slaw and mint raita in a laccha paratha.",
        tags: ["vegan", "street classic"]
    },
    {
        id: "mediterraneo-pita",
        name: "Smoky Lamb Pita",
        stall: "Mediterraneo",
        category: "signature",
        price: 309,
        description: "Harissa lamb, pickled onions, whipped feta and zesty chimichurri.",
        tags: ["chef special", "protein"]
    },
    {
        id: "seoul-wings",
        name: "Honey Gochu Wings",
        stall: "Seoul Fired",
        category: "signature",
        price: 249,
        description: "Double fried wings lacquered with honey-gochujang glaze and sesame dust.",
        tags: ["sticky", "shareable"]
    },
    {
        id: "dolce-affogato",
        name: "Hazelnut Mocha Affogato",
        stall: "Dolce Swirl",
        category: "dessert",
        price: 189,
        description: "Silky gianduja gelato drowned in single-origin espresso shot.",
        tags: ["indulgent", "coffee"]
    },
    {
        id: "sunburn-tonic",
        name: "Yuzu Espresso Tonic",
        stall: "Sunburn Coffee",
        category: "beverage",
        price: 159,
        description: "Sparkling tonic balanced with espresso, yuzu peel and rosemary smoke.",
        tags: ["zesty", "energising"]
    }
];

const combos = {
    "combo-bao": ["bao-combo", "sunburn-brew", "dolce-gelato"]
};

const stallList = document.getElementById("stall-list");
const menuGrid = document.getElementById("menu-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartList = document.getElementById("cart-list");
const cartEmptyState = document.getElementById("cart-empty");
const summarySubtotal = document.getElementById("summary-subtotal");
const summaryFee = document.getElementById("summary-fee");
const summaryTotal = document.getElementById("summary-total");
const placeOrderButton = document.getElementById("place-order");

const cart = new Map();

function formatCurrency(amount) {
    return `₹${amount.toFixed(2)}`;
}

function renderStalls() {
    const fragment = document.createDocumentFragment();

    stallData.forEach((stall) => {
        const card = document.createElement("article");
        card.className = "stall-card";
        card.setAttribute("role", "listitem");
        card.innerHTML = `
            <div class="stall-card__header">
                <div>
                    <p class="stall-card__cuisine">${stall.cuisine}</p>
                    <h3>${stall.name}</h3>
                </div>
                <div class="stall-card__meta" aria-label="Rating and wait time">
                    <span>⭐ ${stall.rating.toFixed(1)}</span>
                    <span>${stall.wait} min wait</span>
                </div>
            </div>
            <p>${stall.prep}</p>
            <div class="stall-card__tags">
                ${stall.tags
                    .map((tag) => `<span class="stall-card__tag">${tag}</span>`)
                    .join("")}
            </div>
        `;
        fragment.appendChild(card);
    });

    stallList.appendChild(fragment);
}

function renderMenuItems(filter = "all") {
    menuGrid.innerHTML = "";

    const filteredItems = menuItems.filter((item) => filter === "all" || item.category === filter);

    if (!filteredItems.length) {
        const emptyCard = document.createElement("p");
        emptyCard.textContent = "No dishes in this category yet. Check back soon!";
        menuGrid.appendChild(emptyCard);
        return;
    }

    const fragment = document.createDocumentFragment();

    filteredItems.forEach((item) => {
        const card = document.createElement("article");
        card.className = "menu-card";
        card.setAttribute("role", "listitem");
        card.innerHTML = `
            <div class="menu-card__header">
                <div>
                    <h3>${item.name}</h3>
                    <p class="menu-card__stall">${item.stall}</p>
                </div>
                <span class="menu-card__price">${formatCurrency(item.price)}</span>
            </div>
            <p class="menu-card__desc">${item.description}</p>
            <div class="menu-card__tags">
                ${item.tags.map((tag) => `<span class="menu-card__tag">${tag}</span>`).join("")}
            </div>
            <button class="btn btn--primary" data-add="${item.id}">Add</button>
        `;
        fragment.appendChild(card);
    });

    menuGrid.appendChild(fragment);
}

function updateCartDisplay() {
    cartList.innerHTML = "";

    if (cart.size === 0) {
        cartEmptyState.hidden = false;
        summarySubtotal.textContent = formatCurrency(0);
        summaryFee.textContent = formatCurrency(0);
        summaryTotal.textContent = formatCurrency(0);
        return;
    }

    cartEmptyState.hidden = true;

    let subtotal = 0;

    cart.forEach((entry) => {
        subtotal += entry.item.price * entry.quantity;
        const li = document.createElement("li");
        li.className = "cart-item";
        li.innerHTML = `
            <div class="cart-item__info">
                <strong>${entry.item.name}</strong>
                <span>${formatCurrency(entry.item.price)} &bull; ${entry.item.stall}</span>
            </div>
            <div class="cart-item__controls" aria-label="Adjust quantity">
                <button type="button" data-adjust="${entry.item.id}" data-delta="-1">−</button>
                <span aria-live="polite">${entry.quantity}</span>
                <button type="button" data-adjust="${entry.item.id}" data-delta="1">+</button>
            </div>
        `;
        cartList.appendChild(li);
    });

    const serviceFee = subtotal * 0.07;
    const total = subtotal + serviceFee;

    summarySubtotal.textContent = formatCurrency(subtotal);
    summaryFee.textContent = formatCurrency(serviceFee);
    summaryTotal.textContent = formatCurrency(total);
}

function addToCart(itemId) {
    const item = menuItems.find((entry) => entry.id === itemId);

    if (!item) {
        console.warn(`Menu item ${itemId} not found`);
        return;
    }

    const existing = cart.get(itemId);
    cart.set(itemId, {
        item,
        quantity: existing ? existing.quantity + 1 : 1
    });

    updateCartDisplay();
}

function adjustCartItem(itemId, delta) {
    const entry = cart.get(itemId);
    if (!entry) return;

    const updatedQuantity = entry.quantity + delta;
    if (updatedQuantity <= 0) {
        cart.delete(itemId);
    } else {
        cart.set(itemId, { item: entry.item, quantity: updatedQuantity });
    }

    updateCartDisplay();
}

function handleFilterClick(event) {
    const { filter } = event.target.dataset;
    if (!filter) return;

    filterButtons.forEach((button) => button.classList.remove("is-active"));
    event.target.classList.add("is-active");
    renderMenuItems(filter);
}

function handleMenuClick(event) {
    const addId = event.target.dataset.add;
    if (addId) {
        addToCart(addId);
        return;
    }

    const adjustId = event.target.dataset.adjust;
    if (adjustId) {
        const delta = Number(event.target.dataset.delta || 0);
        adjustCartItem(adjustId, delta);
    }
}

function handleScrollButtons() {
    document.querySelectorAll("[data-scroll]").forEach((button) => {
        button.addEventListener("click", () => {
            const sectionId = button.dataset.scroll;
            const target = document.getElementById(sectionId);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

function handleComboButtons() {
    document.querySelectorAll("[data-add-combo]").forEach((button) => {
        button.addEventListener("click", () => {
            const comboId = button.dataset.addCombo;
            const comboItems = combos[comboId];
            if (!comboItems) return;

            comboItems.forEach(addToCart);
        });
    });
}

function handlePlaceOrder() {
    if (cart.size === 0) {
        alert("Add a dish to your cart before placing an order.");
        return;
    }

    const itemsSummary = Array.from(cart.values())
        .map((entry) => `${entry.quantity} × ${entry.item.name}`)
        .join("\n");

    const pickup = document.getElementById("pickup-select").value;
    alert(`Order confirmed!\n\n${itemsSummary}\n\nPickup in ${pickup} minutes.`);
    cart.clear();
    updateCartDisplay();
}

function init() {
    renderStalls();
    renderMenuItems();
    updateCartDisplay();

    filterButtons.forEach((button) => button.addEventListener("click", handleFilterClick));
    menuGrid.addEventListener("click", handleMenuClick);
    cartList.addEventListener("click", handleMenuClick);
    handleScrollButtons();
    handleComboButtons();
    placeOrderButton.addEventListener("click", handlePlaceOrder);
}

document.addEventListener("DOMContentLoaded", init);
