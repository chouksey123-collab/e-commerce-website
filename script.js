const bar = document.getElementById('bar');
const nav = document.getElementById('nav');
const close = document.getElementById('close');

/*If there is an element with id='bar' on the page, then run the following code*/
if (bar) {
  bar.addEventListener/*(it listens for user actions like clicks, scrolls, typing, etc.*/
    ('click', () => {
      nav.classList.add('active');
      /*add , remove , toggle , contains*/
    })
}

if (close) {
  close.addEventListener('click', () => {
    nav.classList.remove('active');
  })
}

/*.......................................................................*/

/*..................................................*/
const carticon = document.querySelector("#cart-icon");
const cart = document.querySelector(".cart");
const cartclose = document.querySelector("#cart-close");

carticon.addEventListener("click", () => cart.classList.add("active"));
cartclose.addEventListener("click", () => cart.classList.remove("active"));

/*....code for adding items in cart....*/
const addcartbtn = document.querySelectorAll(".add-cart");
addcartbtn.forEach(button => {
  button.addEventListener('click', event => {
    const productbox = event.target.closest(".pro")/*...pro the common class of all product...*/
    addtocart(productbox); /*..fun. with one parameter productbox */
  })

});

const cartContent = document.querySelector(".cart-content");/*...it should be outside the function thik hai..*/
const addtocart = productbox => {
  const productimgsrc = productbox.querySelector("img").src;
  const producttitle = productbox.querySelector(".pro-title").textContent;
  const productprice = productbox.querySelector(".price").textContent;
  


  /*....to stop product duplication in the cart...
  const cartitems = document.querySelectorAll("cart-product-title");
  for (let item of cartitems) {
    if (item.textContent === producttitle) {
      alert("This Item Is already in the cart");
      return;
    }
  }*/
  const cartbox = document.createElement("div");
  cartbox.classList.add("cart-box");
  cartbox.innerHTML = `
      <img src="${productimgsrc}" class="cart-img">
            <div class="cart-detail">
                <h3 class="cart-product-title">${producttitle}</h3>
                <span class="cart-price">${productprice}</span>
                <div class="cart-quantity">
                    <button id="decrement">-</button>
                    <span class="number">1</span>
                    <button id="increment">+</button>
                </div>
            </div>
            <i class="fa-solid fa-trash cart-remove"></i>
   `;
  /*.... ` this is used for multi line string...*/
  cartContent.appendChild(cartbox);


  cartbox.querySelector(".cart-remove").addEventListener("click", () => {
    cartbox.remove();

     updateTotalprice();/*will also called when any items is removed*/
  });

cartbox.querySelector(".cart-quantity").addEventListener("click", event => {
    const numberelement = cartbox.querySelector(".number");
    const decrementButton = cartbox.querySelector("#decrement");
    let quantity = numberelement.textContent;

    if (event.target.id === "decrement" && quantity > 1) {
      quantity--;
        if (quantity === 1) {
        decrementButton.style.color = "#1d1818ff";
      }
  }
   else if (event.target.id === "increment") {
    quantity++;
    decrementButton.style.color = "#1c1010ff";
  }
    numberelement.textContent = quantity;
    updateTotalprice(); /*to update price when quantity changes*/

  });

  updateTotalprice();
};

/*const updateTotalprice = () => {
  const totalPriceelement = document.querySelector(".total-price");
  const cartboxes = cartContent.querySelectorAll(".cart-box");
  let total = 0;


  cartboxes.forEach(cartbox => {
  const priceelement = cartbox.querySelector(".cart-price");
  const quantityelement = cartbox.querySelector(".number");
  
  // convert text to number, strip currency symbols (₹, $, etc.)
    const priceText = priceElement ? priceElement.textContent.trim() : "0";
    const price = parseFloat(priceText.replace(/[^0-9.-]+/g, "")) || 0;

    const quantity = parseInt(quantityElement ? quantityElement.textContent : 0, 10) || 0;

    total += price * quantity;

  });
  

};*/

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000); // hide after 3s
}


const addCartButtons = document.querySelectorAll(".add-cart");
addCartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    showToast("Product Added to Cart");
  });
});
