// Initialize EmailJS
// script.js

let cart = [];
let total = 0;

function toggleItem(btn, service, price) {
  const index = cart.findIndex(item => item.service === service);

  if (index === -1) {
    cart.push({ service, price });
    btn.innerText = "Remove";
    btn.classList.remove("add-btn");
    btn.classList.add("remove-btn");
  } else {
    cart.splice(index, 1);
    btn.innerText = "Add";
    btn.classList.remove("remove-btn");
    btn.classList.add("add-btn");
  }

  renderCart();
}

function renderCart() {
  const cartTable = document.getElementById("cart-items");
  cartTable.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartTable.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.service}</td>
        <td>₹${item.price}</td>
      </tr>
    `;
  });

  document.getElementById("total-amount").innerText = total.toFixed(2);
}


function removeFromCart(index) {
  const serviceName = cart[index].service;
  cart.splice(index, 1);

  // reset service button
  document.querySelectorAll("#service-list button").forEach(btn => {
    if (btn.dataset.service === serviceName) {
      btn.innerText = "Add";
      btn.style.background = "#1976d2";
    }
  });

  renderCart();
}



function bookNow() {
  const name = document.getElementById("full-name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !email || !phone) {
    alert("Please fill all booking fields.");
    return;
  }

  if (cart.length === 0) {
    alert("Please add at least one service.");
    return;
  }

  alert(`Booking successful for ${name}!`);
  cart = [];
  renderCart();
}

function scrollToServices() {
  document.getElementById("services").scrollIntoView({
    behavior: "smooth"
  });
}
function toggleDark(){
  document.body.classList.toggle("dark");
}

