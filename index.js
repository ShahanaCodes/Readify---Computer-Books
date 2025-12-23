// Cart details
var cartCount = 0;
var cartItems = [];

var cartText = document.querySelector(".cart-count");
var cartModel = document.getElementById("cartModel");
var cartList = document.getElementById("cartItems");
var cartTotal = document.getElementById("cartTotal");

// Add to cart buttons
var addBtns = document.querySelectorAll(".add-btn");

for (var i = 0; i < addBtns.length; i++) {
  addBtns[i].addEventListener("click", function () {

    var bookDiv = this.parentElement;
    var title = bookDiv.getAttribute("data-title");
    var price = Number(bookDiv.getAttribute("data-price"));

    cartItems.push({ title: title, price: price });
    cartCount++;

    cartText.innerHTML = "Cart: " + cartCount;
    alert(title + " added to cart");

    showCartItems();
    cartModel.style.display = "flex";
  });
}

// Show cart items
function showCartItems() {
  cartList.innerHTML = "";
  var total = 0;

  for (var i = 0; i < cartItems.length; i++) {
    var li = document.createElement("li");
    li.innerHTML = cartItems[i].title + " - ₹" + cartItems[i].price;
    cartList.appendChild(li);

    total = total + cartItems[i].price;
  }

  cartTotal.innerHTML = total;
}

// Close cart
document.querySelector(".close-cart").onclick = function () {
  cartModel.style.display = "none";
};

window.onclick = function (e) {
  if (e.target == cartModal) {
    cartModel.style.display = "none";
  }
};

// Login model
var loginModel = document.getElementById("loginModel");
var loginBtn = document.getElementById("loginBtn");
var closeLogin = document.querySelector(".close");

loginBtn.onclick = function () {
  loginModel.style.display = "flex";
};

closeLogin.onclick = function () {
  loginModel.style.display = "none";
};

window.onclick = function (e) {
  if (e.target == loginModal) {
    loginModel.style.display = "none";
  }
};

// Login form
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var user = document.getElementById("username").value;
  var pass = document.getElementById("password").value;

  if (user != "" && pass != "") {
    alert("Login Successful\nUsername: " + user);
    loginModel.style.display = "none";
  }
});

// Contact form
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var msg = document.getElementById("message").value;

  if (name && email && msg) {
    alert("Message sent successfully");
    this.reset();
  }
});
