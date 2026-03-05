let cartCount = 0;
let total = 0;

/* ---------- SHOW CATEGORY ---------- */
function showFlavour(id) {
    let sections = document.querySelectorAll(".flavour-container");
    sections.forEach(sec => sec.style.display = "none");

    document.getElementById(id).style.display = "grid";
}

/* ---------- ADD QUANTITY BUTTONS AUTOMATICALLY ---------- */
document.addEventListener("DOMContentLoaded", function () {

    let cards = document.querySelectorAll(".cake-card");

    cards.forEach(card => {

        let addBtn = card.querySelector("button");

        // Create quantity box
        let qtyBox = document.createElement("div");
        qtyBox.style.display = "flex";
        qtyBox.style.justifyContent = "center";
        qtyBox.style.alignItems = "center";
        qtyBox.style.gap = "10px";
        qtyBox.style.margin = "10px 0";

        let minus = document.createElement("button");
        minus.innerText = "-";

        let qty = document.createElement("span");
        qty.innerText = "1";
        qty.style.minWidth = "20px";
        qty.style.textAlign = "center";

        let plus = document.createElement("button");
        plus.innerText = "+";

        qtyBox.append(minus, qty, plus);

        card.insertBefore(qtyBox, addBtn);

        // Quantity logic
        plus.onclick = function (e) {
            e.stopPropagation();
            qty.innerText = parseInt(qty.innerText) + 1;
        };

        minus.onclick = function (e) {
            e.stopPropagation();
            let value = parseInt(qty.innerText);
            if (value > 1) qty.innerText = value - 1;
        };

        // Store quantity inside button dataset
        addBtn.dataset.qtyRef = qty;
    });

});


/* ---------- MODIFY EXISTING addToCart ---------- */
function addToCart(price) {

    // Find the button that triggered
    let btn = event.target;

    // Get quantity from previous sibling (qty box)
    let qtySpan = btn.parentElement.querySelector("span");
    let quantity = parseInt(qtySpan.innerText);

    cartCount += quantity;
    total += price * quantity;

    document.getElementById("cart-count").innerText = cartCount;
    document.getElementById("total").innerText = total;

    alert("Added to Cart ✅");

    let placeOrderbtn = 
    document.getElementById("place-order");

    placeOrderbtn.addEventListener("click",function(){

        //cart count reset
        document.getElementById("cart-count").innerText = 0;

        //total reset

        document.getElementById("total").innerText = 0;

        //(optional) Alert message

        alert("Order Placed Successfully❤️");
    })
}