const products = [
  { name: "Laptop", price: 50000, image: "images/laptop.jpg" },
  { name: "Mobile", price: 60000, image: "images/mobile.webp" },
  { name: "Headphones", price: 2000, image: "images/headphone.webp" },
  { name: "Keyboard", price: 1500, image: "images/keybored.jpg" }
];

const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const noResult = document.getElementById("noResult");

function displayProducts(list) {
  productContainer.innerHTML = "";

  if (list.length === 0) {
    noResult.style.display = "block";
    return;
  }

  noResult.style.display = "none";

  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "product";

    card.innerHTML = `
      <span class="price">₹${product.price}</span>
      <img src="${product.image}">
      <h3>${product.name}</h3>
    `;

    productContainer.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const result = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );
  displayProducts(result);
});

displayProducts(products);
