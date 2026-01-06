const cartView = document.getElementById("cart-view");
const checkoutView = document.getElementById("checkout-view");
const loadingView = document.getElementById("loading-view");
const successView = document.getElementById("success-view");



// EASY TO EDIT PRODUCT LIST
const products = [
    {
        id: 1,
        name: "Intermediate Pad",
        price: 50,
        image: "products/product 2.webp"
    },
    {
        id: 2,
        name: "Pines Notebook Set",
        price: 150,
        image: "products/product 3.webp"
    },
    {
        id: 3,
        name: "Ballpen",
        price: 7,
        image: "products/product 4.webp"
    },
    {
        id: 4,
        name: "Backpack",
        price: 180,
        image: "products/p5.webp"
    },
    {
        id: 5,
        name: "Scientific Calculator",
        price: 150,
        image: "products/p6.webp"
    },
    {
        id: 6,
        name: "Ruler",
        price: 75,
        image: "products/p7.webp"
    },

    
];

const productContainer = document.getElementById("products");
const cartCount = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const cartItems = document.getElementById("cart-items");

let cart = [];

/* Render Products */
products.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
        <div class="img-box">
            <img src="${product.image}">
        </div>
        <h3>${product.name}</h3>
        <p>₱${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>

    `;
    productContainer.appendChild(div);
});

function getProductById(id) {
    return products.find(p => p.id === id);
}

/* Cart Functions */

function addToCart(id) {
    const product = getProductById(id);
    cart.push(product);
    cartCount.textContent = cart.length;
    renderCart();
}


function removeItem(index) {
    cart.splice(index, 1); // Remove the item from cart
    cartCount.textContent = cart.length; // Update cart count
    renderCart(); // Refresh cart display
}

function renderCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        // Show "Cart is empty" message
        const li = document.createElement("li");
        li.textContent = "Your cart is empty.";
        li.style.fontStyle = "italic";
        li.style.color = "#888";
        cartItems.appendChild(li);
    } else {
        cart.forEach((item, index) => {
            const li = document.createElement("li");
            li.className = "cart-item";

            li.innerHTML = `
            <img src="${item.image}">
            <div>
                <strong>${item.name}</strong><br>
                ₱${item.price} x 
                <button class="qty-btn" onclick="changeQuantity(${index}, -1)">−</button>
                <span id="qty-${index}">${item.quantity || 1}</span>
                <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
        `;
        

            cartItems.appendChild(li);
        });
    }


    

    // Calculate total price
    const total = cart.reduce((sum, item) => {
        const qty = item.quantity || 1;
        return sum + item.price * qty;
    }, 0);

    document.getElementById("cart-total").textContent = `Total: ₱${total.toLocaleString("en-PH", {minimumFractionDigits: 2})}`;

    // Enable/disable checkout button
    const checkoutBtn = document.getElementById("checkout-btn");
    if (cart.length === 0) {
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = 0.6;
        checkoutBtn.style.cursor = "not-allowed";
    } else {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = 1;
        checkoutBtn.style.cursor = "pointer";
    }
}


    // Update total price
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById("cart-total").textContent = `Total: ₱${total.toLocaleString("en-PH", {minimumFractionDigits: 2})}`;

    // Enable or disable checkout button
    const checkoutBtn = document.getElementById("checkout-btn");
    if (cart.length === 0) {
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = 0.6;
        checkoutBtn.style.cursor = "not-allowed";
    } else {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = 1;
        checkoutBtn.style.cursor = "pointer";
    }

    function changeQuantity(index, delta) {
        const item = cart[index];
        if (!item.quantity) item.quantity = 1;
    
        item.quantity += delta;
    
        // Prevent quantity from going below 1
        if (item.quantity < 1) item.quantity = 1;
    
        // Update quantity display
        document.getElementById(`qty-${index}`).textContent = item.quantity;
    
        // Update total
        renderCart();
    }
    


function addToCart(id) {
    const product = getProductById(id);
    cart.push(product);
    cartCount.textContent = cart.length;
    renderCart();
}



/* Modal Controls */
document.getElementById("cart-btn").onclick = () => {
    cartModal.classList.remove("hidden");
};
document.getElementById("checkout-btn").onclick = () => {
    if (cart.length === 0) {
        alert("Please add item to your Cart");
        return;
    }
    function updateCartButton() {
        const checkoutBtn = document.getElementById("checkout-btn");
        if (cart.length === 0) {
            checkoutBtn.disabled = true;
            checkoutBtn.style.opacity = 0.6;
            checkoutBtn.style.cursor = "not-allowed";
        } else {
            checkoutBtn.disabled = false;
            checkoutBtn.style.opacity = 1;
            checkoutBtn.style.cursor = "pointer";
        }
    }
    
    // Call this whenever cart changes
    cartCount.textContent = cart.length;
    updateCartButton();
    
    cartView.classList.add("hidden");
    checkoutView.classList.remove("hidden");
};

document.getElementById("close-cart").onclick = () => {
    cartModal.classList.add("hidden");
};
document.getElementById("done-btn").onclick = () => {
    const name = document.getElementById("cust-name").value;
    const address = document.getElementById("cust-address").value;
    const number = document.getElementById("cust-number").value;

    if (!name || !address || !number) {
        alert("Please fill out all fields");
        return;
    }

    checkoutView.classList.add("hidden");
    loadingView.classList.remove("hidden");

    setTimeout(() => {
        loadingView.classList.add("hidden");
        successView.classList.remove("hidden");

        setTimeout(resetShop, 2000);
    }, 3000);
};
function resetShop() {
    successView.classList.add("hidden");
    cartModal.classList.add("hidden");

    cart = [];
    cartCount.textContent = "0";
    cartItems.innerHTML = "";

    cartView.classList.remove("hidden");
}
document.getElementById("close-cart").onclick = () => {
    cartModal.classList.add("hidden");
};

const menuBtn = document.getElementById("menu-btn");
const mobileNav = document.getElementById("mobile-nav");

menuBtn.onclick = () => {
    menuBtn.classList.toggle("active");
    mobileNav.classList.toggle("show");
};

