// MENU DATA

const menuItems = [
  {
    name: "French Fries",
    price: 120,
    category: "Starters",
    description: "Crispy golden potato fries.",
    isVeg: true
  },

  {
    name: "Chicken Wings",
    price: 220,
    category: "Starters",
    description: "Spicy grilled chicken wings.",
    isVeg: false
  },

  {
    name: "Paneer Butter Masala",
    price: 260,
    category: "Main Course",
    description: "Creamy paneer curry with spices.",
    isVeg: true
  },

  {
    name: "Butter Chicken",
    price: 320,
    category: "Main Course",
    description: "Rich and creamy chicken curry.",
    isVeg: false
  },

  {
    name: "Veg Biryani",
    price: 240,
    category: "Biryani",
    description: "Aromatic vegetable biryani.",
    isVeg: true
  },

  {
    name: "Chicken Biryani",
    price: 340,
    category: "Biryani",
    description: "Classic spicy chicken biryani.",
    isVeg: false
  },

  {
    name: "Mutton Biryani",
    price: 390,
    category: "Biryani",
    description: "Traditional mutton dum biryani.",
    isVeg: false
  },

  {
    name: "Gulab Jamun",
    price: 90,
    category: "Desserts",
    description: "Soft milk-solid sweet balls.",
    isVeg: true
  },

  {
    name: "Brownie",
    price: 140,
    category: "Desserts",
    description: "Warm chocolate brownie delight.",
    isVeg: true
  },

  {
    name: "Falooda",
    price: 120,
    category: "Desserts",
    description: "Cold dessert drink with ice cream.",
    isVeg: true
  },

  {
    name: "Mango Lassi",
    price: 110,
    category: "Beverages",
    description: "Refreshing mango yogurt drink.",
    isVeg: true
  },

  {
    name: "Mint Mojito",
    price: 130,
    category: "Beverages",
    description: "Cool mint and lime refreshment.",
    isVeg: true
  }
];

// DOM ELEMENTS

const menuContainer = document.getElementById("menu-container");
const filterButtons = document.querySelectorAll(".filter-btn");

const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

// CART

let cart = [];

// RENDER MENU

function renderMenu(items){

    menuContainer.innerHTML = "";

    items.forEach((item) => {

        const card = document.createElement("div");

        card.classList.add("menu-card");

        card.innerHTML = `
        
            <div class="menu-image">
                ${item.name}
            </div>

            <div class="card-content">

                <div class="card-top">

                    <h3>${item.name}</h3>

                    <div class="veg-indicator ${item.isVeg ? 'veg' : 'non-veg'}"></div>

                </div>

                <p class="price">₹${item.price}</p>

                <p class="description">${item.description}</p>

                <span class="category">${item.category}</span>

                <button class="add-btn">
                    Add to Cart
                </button>

            </div>
        `;

        const addButton = card.querySelector(".add-btn");

        addButton.addEventListener("click", () => {

            addToCart(item);

            addButton.innerText = "Added!";

            setTimeout(() => {
                addButton.innerText = "Add to Cart";
            }, 1000);
        });

        menuContainer.appendChild(card);
    });
}

// FILTER BUTTONS

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        document
            .querySelector(".filter-btn.active")
            .classList.remove("active");

        button.classList.add("active");

        const category = button.dataset.category;

        if(category === "All"){
            renderMenu(menuItems);
        }
        else{

            const filteredItems = menuItems.filter((item) => {
                return item.category === category;
            });

            renderMenu(filteredItems);
        }
    });
});

// ADD TO CART

function addToCart(item){

    const existingItem = cart.find((cartItem) => {
        return cartItem.name === item.name;
    });

    if(existingItem){
        existingItem.quantity += 1;
    }
    else{

        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCart();
}

// UPDATE CART

function updateCart(){

    let totalItems = 0;
    let totalAmount = 0;

    cart.forEach((item) => {

        totalItems += item.quantity;

        totalAmount += item.price * item.quantity;
    });

    cartCount.innerText = totalItems;

    cartTotal.innerText = totalAmount;
}

// INITIAL RENDER

renderMenu(menuItems);