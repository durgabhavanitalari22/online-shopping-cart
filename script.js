
let cart = [];

function addToCart(name, price) {
    let product = cart.find(item => item.name === name);

    if (product) {
        product.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    alert(name + " added to cart!");
}

function updateCart() {
    let items = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    items.innerHTML = "";

    if (cart.length === 0) {
        items.innerHTML = "Your cart is empty.";
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        count += item.quantity;

        items.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="changeQuantity(${index}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("count").innerText = count;
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function showCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

updateCart();
