// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCuKGAcnK2xvdP-cVLCojcYKC3ZNaOpemg",
  authDomain: "dynamic-image-slider.firebaseapp.com",
  projectId: "dynamic-image-slider",
  storageBucket: "dynamic-image-slider.firebasestorage.app",
  messagingSenderId: "150038357434",
  appId: "1:150038357434:web:c79a9fc52dccaac0a22983",
  measurementId: "G-EE0KHCTKVW"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let products = [];

async function loadProducts() {
    try {

        const querySnapshot = await getDocs(collection(db, "sliderImages"));

        console.log("Documents found:", querySnapshot.size);

        products = [];

        querySnapshot.forEach((doc) => {
            console.log(doc.data());

            products.push({
                id: doc.id,
                ...doc.data()
            });
        });

        console.log(products);

        createCarousel();

    } catch (error) {
        console.error(error);
    }
}
// ==============================
// VARIABLES
// ==============================

const carousel = document.getElementById("carousel");
const productDetails = document.getElementById("product-details");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");

let currentIndex = 0;
let angle = 0;
let cart = [];

const radius = 320;

// ==============================
// CREATE CAROUSEL
// ==============================

function createCarousel() {

    carousel.innerHTML = "";

    products.forEach((product, index) => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
        `;

        card.onclick = () => {

           currentIndex = index;
           angle = -(360 / products.length) * index;

           rotateCarousel();

        };

        carousel.appendChild(card);

    });

    rotateCarousel();

}

// ==============================
// ROTATE CAROUSEL
// ==============================

function rotateCarousel() {

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {

        card.classList.remove("active");

        const cardAngle = (360 / products.length) * index + angle;

        card.style.transform = `
            rotateY(${cardAngle}deg)
            translateZ(${radius}px)
        `;

        const normalized = ((cardAngle % 360) + 360) % 360;

        if (normalized > 330 || normalized < 30) {

            card.classList.add("active");

            card.style.opacity = "1";
            card.style.filter = "blur(0px)";
            card.style.zIndex = "100";
            card.style.transform += " scale(1.15)";

        }

        else if (normalized > 270 || normalized < 90) {

            card.style.opacity = "0.8";
            card.style.filter = "blur(1px)";
            card.style.zIndex = "50";
            card.style.transform += " scale(0.85)";

        }

        else {

            card.style.opacity = "0.4";
            card.style.filter = "blur(2px)";
            card.style.zIndex = "1";
            card.style.transform += " scale(0.65)";

        }

    });

    showProduct(products[currentIndex]);

}

// ==============================
// PRODUCT DETAILS
// ==============================

function showProduct(product) {

    productDetails.innerHTML = `

        <img src="${product.image}" alt="${product.name}">

        <h2>${product.name}</h2>

        <h3>₹${product.price}</h3>

        <button onclick="addToCart('${product.id}')">
            Add To Cart
        </button>

    `;

}

// ==============================
// NEXT BUTTON
// ==============================

document.getElementById("next").onclick = () => {

    currentIndex++;

    if (currentIndex >= products.length)
        currentIndex = 0;

    angle -= 360 / products.length;

    rotateCarousel();

};

// ==============================
// PREVIOUS BUTTON
// ==============================

document.getElementById("prev").onclick = () => {

    currentIndex--;

    if (currentIndex < 0)
        currentIndex = products.length - 1;

    angle += 360 / products.length;

    rotateCarousel();

};

// ==============================
// AUTO ROTATE
// ==============================

let autoRotate = setInterval(() => {

    currentIndex++;

    if (currentIndex >= products.length)
        currentIndex = 0;

    angle -= 360 / products.length;

    rotateCarousel();

}, 3000);

carousel.addEventListener("mouseenter", () => {

    clearInterval(autoRotate);

});

carousel.addEventListener("mouseleave", () => {

    autoRotate = setInterval(() => {

        currentIndex++;

        if (currentIndex >= products.length)
            currentIndex = 0;

        angle -= 360 / products.length;

        rotateCarousel();

    }, 3000);

});
// ==============================
// ADD TO CART
// ==============================

function addToCart(id){

    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if(existing){

        existing.qty++;

    }else{

        cart.push({
            ...product,
            qty:1
        });

    }

    updateCart();

}

// Make functions available globally
window.addToCart = addToCart;
window.changeQty = changeQty;

// ==============================
// UPDATE CART
// ==============================

function updateCart(){

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item=>{

        total += item.price * item.qty;
        count += item.qty;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

        <div>

            <h3>${item.name}</h3>

            <p>₹${item.price}</p>

        </div>

        <div class="quantity">

    <button onclick="changeQty('${item.id}',-1)">−</button>

    <span>${item.qty}</span>

    <button onclick="changeQty('${item.id}',1)">+</button>

    </div>

        `;

        cartItems.appendChild(div);

    });

    cartCount.innerText = count;

    totalPrice.innerText = total;

}

// ==============================
// CHANGE QUANTITY
// ==============================

function changeQty(id,value){

    const item = cart.find(p=>p.id===id);

    if(!item) return;

    item.qty += value;

    if(item.qty <= 0){

        cart = cart.filter(p=>p.id!==id);

    }

    updateCart();

}

// ==============================
// START PROJECT
// ==============================

loadProducts();

updateCart();

// ==============================
// KEYBOARD NAVIGATION
// ==============================

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {

        currentIndex++;

        if (currentIndex >= products.length) {
            currentIndex = 0;
        }

        angle -= 360 / products.length;
        rotateCarousel();

    }

    if (event.key === "ArrowLeft") {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = products.length - 1;
        }

        angle += 360 / products.length;
        rotateCarousel();

    }

});
