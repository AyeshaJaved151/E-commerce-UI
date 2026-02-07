let total = 0;
let index = 0;

const products = [
  { name: "Headphones", price: 50, img: "images/headphones.jpg" },
  { name: "Smart Watch", price: 80, img: "images/watch.jpg" },
  { name: "Shoes", price: 60, img: "images/shoess.jpg" },
  { name: "Camera", price: 120, img: "images/camera.jpg" },
  { name: "Bag", price: 40, img: "images/bag.jpg" },
  { name: "Laptop", price: 300, img: "images/laptop.jpg" }
];

function addToCart(price) {
  total += price;
  document.getElementById("cartTotal").innerText = total;
}

function loadMore() {
  const list = document.getElementById("productList");

  for (let i = index; i < index + 3 && i < products.length; i++) {
    list.innerHTML += `
      <div class="col-md-4">
        <div class="card product-card h-100 text-center">
          <img src="${products[i].img}" class="card-img-top p-3" alt="">
          <div class="card-body">
            <h5 class="card-title">${products[i].name}</h5>
            <p class="card-text">$${products[i].price}</p>
            <button class="btn btn-purple w-100"
              onclick="addToCart(${products[i].price})">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  }

  index += 3;

  if (index >= products.length) {
    document.getElementById("nextBtn").style.display = "none";
  }
}

/* Initial Load */
loadMore();
