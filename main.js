const menu = [
    {
        id: 1,
        title: "Aurora Espresso",
        category: "coffee",
        price: 3.50,
        desc: "Bold and intense with a caramel finish.",
    },
    {
        id: 2,
        title: "Velvet Latte",
        category: "coffee",
        price: 4.75,
        desc: "Smooth steamed milk poured over rich espresso.",
    },
    {
        id: 3,
        title: "Emerald Matcha",
        category: "tea",
        price: 5.25,
        desc: "Premium grade green tea whisked to perfection.",
    },
    {
        id: 4,
        title: "Almond Croissant",
        category: "snacks",
        price: 3.95,
        desc: "Flaky pastry filled with sweet almond cream.",
    },
    {
        id: 5,
        title: "Cold Brew Bloom",
        category: "coffee",
        price: 4.50,
        desc: "Steeped for 24 hours for a low-acid, floral kick.",
    },
    {
        id: 6,
        title: "Hibiscus Breeze",
        category: "tea",
        price: 4.25,
        desc: "Refreshing herbal infusion with a tart berry note.",
    }
];

const menuItemsContainer = document.querySelector(".menu-items");
const filterBtns = document.querySelectorAll(".filter-btn");
const greetingEl = document.getElementById("greeting");

// Initialize
window.addEventListener("DOMContentLoaded", () => {
    displayMenuItems(menu);
    setGreeting();
});

// Dynamic Greeting
function setGreeting() {
    const hours = new Date().getHours();
    let text = "Welcome to Aurora";
    if (hours < 12) text = "Good Morning from Aurora";
    else if (hours < 18) text = "Good Afternoon at Aurora";
    else text = "Good Evening with Aurora";
    greetingEl.textContent = text;
}

// Display Menu
function displayMenuItems(menuItems) {
    let displayMenu = menuItems.map((item) => {
        return `<article class="menu-item">
            <div class="item-info">
                <header>
                    <h4>${item.title}</h4>
                    <span class="price">$${item.price.toFixed(2)}</span>
                </header>
                <p class="item-text">${item.desc}</p>
            </div>
        </article>`;
    });
    displayMenu = displayMenu.join("");
    menuItemsContainer.innerHTML = displayMenu;
}

// Filtering
filterBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        const category = e.currentTarget.dataset.id;
        
        // Update active button
        filterBtns.forEach(b => b.classList.remove("active"));
        e.currentTarget.classList.add("active");

        const menuCategory = menu.filter((menuItem) => {
            if (menuItem.category === category) {
                return menuItem;
            }
        });

        if (category === "all") {
            displayMenuItems(menu);
        } else {
            displayMenuItems(menuCategory);
        }
    });
});
