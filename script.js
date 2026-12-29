/* MODULE 1: VARIABLES AND SCOPE*/

const canteenName = "RGUKT Canteen";
const gstRate = 5;

let cart = {};

function exploreScope() {

    var message = "var example";

    let quantity = 5;

    const discount = 10;

    function functionScope() {
        let bill = 500;
        return "Function scope: " + bill;
    }

    if (true) {
        let blockValue = 100;
        const tax = 5;

        console.log(blockValue, tax);
    }

    function outerFunction() {
        let total = 500;

        function innerFunction() {
            return total;
        }

        return innerFunction();
    }

    document.getElementById("scopeOutput").textContent =
        "Global Scope: " + canteenName +
        "\nvar: " + message +
        "\nlet: " + quantity +
        "\nconst: " + discount +
        "\n" + functionScope() +
        "\nLexical Scope: " + outerFunction();

    console.log("Variable and Scope Demonstration");
}


/* 
   MODULE 2: FUNCTIONS*/

// Function declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

function functionDeclaration() {
    let result = calculateTotal(100, 2);

    document.getElementById("functionOutput").textContent =
        "Function Declaration\nTotal = ₹" + result;
}

// Function expression
const calculateGST = function(amount) {
    return amount * 0.05;
};

function functionExpression() {
    let result = calculateGST(500);

    document.getElementById("functionOutput").textContent =
        "Function Expression\nGST = ₹" + result;
}

// Arrow function
const calculateDiscount = amount => amount * 0.10;

function arrowFunction() {
    let result = calculateDiscount(500);

    document.getElementById("functionOutput").textContent =
        "Arrow Function\nDiscount = ₹" + result;
}

// Anonymous function
document.getElementById("anonymousBtn").addEventListener(
    "click",
    function() {
        document.getElementById("functionOutput").textContent =
            "Anonymous Function Executed!";
    }
);

// IIFE
(function() {
    console.log("Canteen Application Initialized");
})();

function runIIFE() {
    (function() {
        document.getElementById("functionOutput").textContent =
            "IIFE executed immediately!";
    })();
}

// Function without parameters
function welcome() {
    console.log("Welcome to RGUKT Canteen");
}

welcome();

// Function without return value
function orderMessage() {
    console.log("Order placed successfully");
}


/*MODULE 3: JAVASCRIPT EVENTS
 */

// Mouse events
const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("mouseover", function() {
    mouseBtn.style.background = "green";
});

mouseBtn.addEventListener("mouseout", function() {
    mouseBtn.style.background = "#642630";
});

mouseBtn.addEventListener("click", function() {
    alert("Mouse Click Event Triggered!");
});

mouseBtn.addEventListener("dblclick", function() {
    alert("Double Click Event Triggered!");
});

// Keyboard events
document.getElementById("keyInput").addEventListener(
    "keydown",
    function(event) {
        document.getElementById("keyOutput").textContent =
            "Key Pressed: " + event.key;
    }
);

// Form events
document.getElementById("demoForm").addEventListener(
    "submit",
    function(event) {
        event.preventDefault();

        let name = document.getElementById("studentName").value;

        document.getElementById("formOutput").textContent =
            "Welcome " + name;
    }
);


/*  MODULE 4: EVENT TRIGGERS*/

// Inline event
function inlineEvent() {
    document.getElementById("triggerOutput").textContent =
        "Inline Event Executed!";
}

// DOM event property
document.getElementById("domBtn").onclick = function() {
    document.getElementById("triggerOutput").textContent =
        "DOM Event Property Executed!";
};

// addEventListener
const listenerBtn = document.getElementById("listenerBtn");

function showMessage() {
    document.getElementById("triggerOutput").textContent =
        "addEventListener Executed!";
}

listenerBtn.addEventListener("click", showMessage);

// removeEventListener
document.getElementById("removeBtn").addEventListener(
    "click",
    function() {
        listenerBtn.removeEventListener("click", showMessage);

        document.getElementById("triggerOutput").textContent =
            "Event Listener Removed!";
    }
);

// Programmatic click()
document.getElementById("actualAddBtn").addEventListener(
    "click",
    function() {
        addToCart("Masala Dosa");
    }
);

document.getElementById("autoAddBtn").addEventListener(
    "click",
    function() {
        document.getElementById("actualAddBtn").click();
    }
);

// dispatchEvent and CustomEvent
document.getElementById("customBtn").addEventListener(
    "click",
    function() {
        const orderEvent = new CustomEvent("orderPlaced", {
            detail: {
                orderId: 101,
                status: "Success"
            }
        });

        document.dispatchEvent(orderEvent);
    }
);

document.addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerOutput").textContent =
        "Custom Event: Order " +
        event.detail.orderId + " - " +
        event.detail.status;
});


/*  MODULE 5: POPUP BOXES*/

// Alert
function showAlert() {
    alert("Welcome to RGUKT Canteen!");
}

// Confirm
function showConfirm() {
    let result = confirm("Do you want to continue?");

    document.getElementById("popupOutput").textContent =
        result ? "Order Confirmed!" : "Order Cancelled!";
}

// Prompt
function showPrompt() {
    let name = prompt("Enter your name:");

    document.getElementById("popupOutput").textContent =
        name ? "Welcome " + name : "No name entered";
}



// Add food to cart
function addToCart(item) {
    const foodPrices = {
    "Veg Fried Rice": 80,
    "Chicken Biryani": 150,
    "Masala Dosa": 60,
    "Sandwich": 50,
    "Fresh Juice": 40,
    "Pizza":89
};

    if (cart[item]) {
        cart[item].quantity++;
    } else {
        cart[item] = {
            price: foodPrices[item],
            quantity: 1
        };
    }

    displayCart();
}

// Add buttons
document.querySelectorAll(".addBtn").forEach(button => {

    button.addEventListener("click", function() {

        addToCart(this.dataset.food);

    });

});

// Display cart
function displayCart() {

    let container = document.getElementById("cartItems");

    container.innerHTML = "";

    let subtotal = 0;

    for (let item in cart) {

        let price = cart[item].price;
        let quantity = cart[item].quantity;

        let itemTotal = price * quantity;

        subtotal += itemTotal;

        container.innerHTML += `
            <div class="cart-row">
                <span>
                    ${item}<br>
                    ₹${price} × ${quantity}
                </span>

                <span>₹${itemTotal}</span>

                <span>
                    <button onclick="changeQuantity('${item}', 1)">+</button>
                    <button onclick="changeQuantity('${item}', -1)">-</button>
                    <button onclick="removeItem('${item}')">Remove</button>
                </span>
            </div>
        `;
    }

    if (Object.keys(cart).length === 0) {
        container.innerHTML = "<p>Your cart is empty.</p>";
    }

    let gst = calculateGST(subtotal);

    let discount = calculateDiscount(subtotal);

    let total = subtotal + gst - discount;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("total").textContent =
        total.toFixed(2);

    // Custom event for cart updates
    const cartEvent = new Event("cartUpdated");

    container.dispatchEvent(cartEvent);
}

// Increase or decrease quantity
function changeQuantity(item, amount) {

    if (!cart[item]) return;

    cart[item].quantity += amount;

    if (cart[item].quantity <= 0) {
        delete cart[item];
    }

    displayCart();
}

// Remove item
function removeItem(item) {

    delete cart[item];

    displayCart();
}

// Listen for custom cart event
document.getElementById("cartItems").addEventListener(
    "cartUpdated",
    function() {
        console.log("Cart Updated Successfully!");
    }
);


/*  FOOD SEARCH*/

document.getElementById("searchFood").addEventListener(
    "input",
    function() {

        let search = this.value.toLowerCase();

        document.querySelectorAll(".food-card").forEach(card => {

            let name = card.dataset.name.toLowerCase();

            card.style.display =
                name.includes(search) ? "block" : "none";

        });

    }
);


/* 
   FINAL BILL AND ORDER
 */

function placeOrder() {

    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let confirmOrder = confirm(
        "Do you want to place your order?"
    );

    if (confirmOrder) {

        let customerName = prompt("Enter your name:");

        if (!customerName || !customerName.trim()) {
            alert("Please enter your name. Order not placed.");
            return;
        }

        let total = document.getElementById("total").textContent;

        alert(
            "Thank you " + customerName.trim() +
            "! Your order has been placed successfully.\n" +
            "Final Bill: ₹" + total
        );

        orderMessage();

        cart = {};

        displayCart();

    } else {

        alert("Order Cancelled!");

    }
}


/* WINDOW EVENTS*/

window.addEventListener("resize", function() {
    console.log("Window resized");
});

window.addEventListener("load", function() {
    console.log("Canteen Website Loaded Successfully");
});

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM Content Loaded")});

    /* PARTICLES.JS ANIMATION */

/* PARTICLES.JS ANIMATION */

particlesJS("particles-js", {

    "particles": {

        "number": {
            "value": 250,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },

        "color": {
            "value": "#df1a3a"
        },

        "shape": {
            "type": "circle"
        },

        "opacity": {
            "value": 0.6,
            "random": true
        },

        "size": {
            "value": 4,
            "random": true
        },

        "line_linked": {
            "enable": false,
            "distance": 150,
            "color": "#c58399",
            "opacity": 0.4,
            "width": 1
        },

        "move": {
            "enable": true,
            "speed": 2,
            "direction": "bottom",
            "random": true,
            "straight": false,
            "out_mode": "out"
        }
    },

    "interactivity": {

        "detect_on": "canvas",

        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab"
            },

            "onclick": {
                "enable": true,
                "mode": "push"
            },

            "resize": true
        },

        "modes": {

            "grab": {
                "distance": 140,
                "line_linked": {
                    "opacity": 1
                }
            },

            "push": {
                "particles_nb": 4
            }
        }
    },

    "retina_detect": true

});


gsap.from(".welcome-content h1", {
    x: -100,
    opacity: 0,
    duration: 1.5,
    ease: "power2.out"
});

gsap.from(".welcome-content h2", {
    x: -100,
    opacity: 0,
    duration: 1.5,
    delay: 0.5,
    ease: "power2.out"
});

gsap.from(".welcome-content p", {
    y: 30,
    opacity: 0,
    duration: 1.5,
    delay: 1,
    ease: "power2.out"
});

gsap.from(".explore-btn", {
    y: 30,
    opacity: 0,
    scale: 0.8,
    duration: 1,
    delay: 1.5,
    ease: "back.out(1.7)"
});

gsap.from(".welcome-image", {
    x: 100,
    opacity: 0,
    duration: 2,
    delay: 0.5,
    ease: "power2.out"
});
vanillaTilt.init(document.querySelectorAll(".food-card"),
{
    max:15,
    speed:400,
    glare:true,
    "max-glare":0.3,
    scale:1.03
});