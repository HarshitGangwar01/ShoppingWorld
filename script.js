
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 5,
        name: "Sunglasses",
        price: 799,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 6,
        name: "Casual T-Shirt",
        price: 699,
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    }
];

let cart = [];
let currentCategory = "All";

function displayProducts() {
    let list = document.getElementById("product-list");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    let filtered = products.filter(product => {
        return (
            (currentCategory === "All" ||
             product.category === currentCategory) &&
            product.name.toLowerCase().includes(search)
        );
    });

    filtered.forEach(product => {
        list.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });

    if (filtered.length === 0) {
        list.innerHTML = "<p>No products found.</p>";
    }
}

function filterProducts(category) {
    currentCategory = category;
    displayProducts();
}

function addToCart(id) {
    let item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        let product = products.find(p => p.id === id);
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

function updateCart() {
    let count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cart-count").innerText = count;

    let items = document.getElementById("cart-items");
    items.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        items.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>
                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

function changeQuantity(id, amount) {
    let item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function showCart() {
    document.getElementById("cart-modal").style.display = "flex";
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Demo order placed successfully!");

    cart = [];
    updateCart();
    closeCart();
}

displayProducts();
updateCart();
