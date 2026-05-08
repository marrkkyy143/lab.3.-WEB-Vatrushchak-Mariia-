// модальне
// const modal = document.createElement("div");
// modal.style.position = "fixed";
// modal.style.top = "0";
// modal.style.left = "0";
// modal.style.width = "100%";
// modal.style.height = "100%";
// modal.style.background = "rgba(0,0,0,0.6)";
// modal.style.display = "none";
// modal.style.justifyContent = "center";
// modal.style.alignItems = "center";
// modal.style.zIndex = "1000";

// const modalContent = document.createElement("div");
// modalContent.style.background = "#fff";
// modalContent.style.padding = "20px";
// modalContent.style.borderRadius = "10px";
// modalContent.style.textAlign = "center";
// modalContent.style.position = "relative";
// modalContent.style.width = "300px";

// const closeBtn = document.createElement("span");
// closeBtn.innerText = "Х";
// closeBtn.style.position = "absolute";
// closeBtn.style.top = "10px";
// closeBtn.style.right = "10px";
// closeBtn.style.cursor = "pointer";
// closeBtn.style.fontSize = "20px";

// const title = document.createElement("h1");
// title.innerText = "Пропозиція тижня!";


// const img = document.createElement("img");
// img.src = "guitar1.png";
// img.style.width = "100%";
// img.style.margin = "10px 0";


// const text = document.createElement("h3");
// text.innerText = "Гітара Gibson Les Paul Supreme всього за 1999$";

// closeBtn.onclick = () => {
//     document.body.removeChild(modal);
// };

// modalContent.appendChild(closeBtn);
// modalContent.appendChild(title);
// modalContent.appendChild(img);
// modalContent.appendChild(text);
// modal.appendChild(modalContent);

// document.body.appendChild(modal);

// let canClose = false;
// setTimeout(() => {
//   modal.style.display = "flex";
// }, 1000);
// setTimeout(() => {
//   canClose = true;
// }, 5000);   
// closeBtn.onclick = function () {
//   if (canClose) {
//     modal.style.display = "none";
//   }
// };
// кінець модалки

// ПОКАЗ ПРОДУКТІВ
let container = document.getElementById("products");
let currentIndex = 0;     
const itemsPerLoad = 3;    

function showProducts(list, reset=false) {

    if(reset) {
        container.innerHTML = "";
        currentIndex = 0;
    }

    let nextIndex = currentIndex + itemsPerLoad;
    let toShow = list.slice(currentIndex, nextIndex);

    toShow.forEach(function(p) {

        container.innerHTML += `
            <div class="col-12 col-md-4 mb-4">
                <div class="card h-100">
                    <img src="${p.img}" class="card-img-top">
                    <div class="card-body">
                        <h5>${p.name}</h5>
                     <p class="short-desc" id="desc-${currentIndex}">
  ${p.desc.length > 60 ? p.desc.slice(0, 60) + '...' : p.desc}
</p>
${p.desc.length > 60 ? `<button class="btn btn-link btn-sm" onclick="toggleDesc(this, '${p.desc.replace(/'/g,"\\'")}')">Докладніше</button>` : ''}
                        <p>Price: $${p.price}</p>
                    </div>
                </div>
            </div>
        `;
    });

    currentIndex = nextIndex;
 if (currentIndex >= list.length) {
        document.getElementById("loadMoreBtn").style.display = "none";
    }
}

showProducts(products);

document.getElementById("loadMoreBtn").addEventListener("click", function() {
    showProducts(products);
});

const filterContainer = document.getElementById("typeFilters");


// Фільтр


let types = ["all", ...new Set(products.map(p => p.type))];

types.forEach(type => {
    const btn = document.createElement("button");

    btn.innerText = type;
    btn.className = "btn btn-light m-1";

    btn.onclick = function() {
        filterProducts(type);
    };

    filterContainer.appendChild(btn);
});
function filterProducts(type) {

    let filtered;
    if(type === "all") filtered = products;
    else filtered = products.filter(p => p.type === type);

    container.innerHTML = "";
    currentIndex = 0;

    while (currentIndex < filtered.length) {
        showProducts(filtered);
    }

    document.getElementById("loadMoreBtn").style.display = "none";
}

// фільтр кіфнець

// Кнопка більше
function toggleDesc(btn, fullDesc) {
    const descEl = btn.previousElementSibling; 
    if (btn.innerText === 'Докладніше') {
        descEl.innerText = fullDesc;
        btn.innerText = 'Згорнути';
    } else {
        descEl.innerText = fullDesc.slice(0, 60) + '...';
        btn.innerText = 'Докладніше';
    }
}
// Кінець кнопки

// кнопка ввкрх
const scrollBtn = document.getElementById("scrollTopBtn");

window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
};

scrollBtn.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};

 
// ПОШУК
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("change", function() {

    let value = searchInput.value.toLowerCase();
    
    let filtered = products.filter(p => 
        p.name.toLowerCase().includes(value)
    );

    container.innerHTML = "";
    currentIndex = 0;

    while (currentIndex < filtered.length) {
        showProducts(filtered);
    }

    document.getElementById("loadMoreBtn").style.display = "none";
});



//КОШИК
let cart = [];
function addToCart(product) {

    cart.push({
        name: product.name,
        price: product.price,
        img: product.img,
        quantity: 1
    });

    renderCart();

    openCart(); 
}
function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${item.img}" class="cart-img">

                <div class="cart-info">
                    <h4>${item.name}</h4>

                    <p>${item.price} $</p>

                    <input 
                        type="number" 
                        min="1" 
                        value="${item.quantity}"
                        onchange="updateQuantity(${index}, this.value)"
                    >

                    <button 
                        class="remove-btn"
                        onclick="removeFromCart(${index})">
                        Видалити
                    </button>
                </div>

            </div>
        `;
    });

    cartTotal.innerText = total;
}
function updateQuantity(index, value) {
    cart[index].quantity = Number(value);
    renderCart();
}
function showProducts(list, reset=false) {

    if(reset) {
        container.innerHTML = "";
        currentIndex = 0;
    }

    let nextIndex = currentIndex + itemsPerLoad;
    let toShow = list.slice(currentIndex, nextIndex);

    toShow.forEach(function(p) {

        container.innerHTML += `
            <div class="col-12 col-md-4 mb-4">
                <div class="card h-100">
                    <img src="${p.img}" class="card-img-top">
                    <div class="card-body">

                        <h5>${p.name}</h5>

                        <p class="short-desc">
                            ${p.desc.length > 60 ? p.desc.slice(0, 60) + '...' : p.desc}
                        </p>

                        ${p.desc.length > 60 ? `
                            <button class="btn btn-link btn-sm"
                                onclick="toggleDesc(this, '${p.desc.replace(/'/g,"\\'")}')">
                                Докладніше
                            </button>
                        ` : ''}

                        <p>Price: $${p.price}</p>


                        <button class="btn btn-dark btn-sm"
                            onclick='addToCart(${JSON.stringify(p).replace(/'/g,"\\'")})'>
                            Купити
                        </button>

                    </div>
                </div>
            </div>
        `;
    });

    currentIndex = nextIndex;

    if (currentIndex >= list.length) {
        document.getElementById("loadMoreBtn").style.display = "none";
    }
}
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");

// відкриття
function openCart() {
    cartPanel.classList.add("active");
    cartOverlay.classList.add("active");
}

// закриття
function closeCart() {
    cartPanel.classList.remove("active");
    cartOverlay.classList.remove("active");
}
document.addEventListener("DOMContentLoaded", () => {
    const cartIcon = document.querySelector(".icons svg:nth-child(2)");

    cartIcon.style.cursor = "pointer";

    cartIcon.addEventListener("click", openCart);

    cartOverlay.addEventListener("click", closeCart);
});

//видалення
function removeFromCart(index) {
    cart.splice(index, 1);

    renderCart();
}
//КІНЕЦЬ КРОШИКА




