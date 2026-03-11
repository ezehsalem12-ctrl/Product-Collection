// https://fakestoreapi.com/products
const showAllBtn = document.getElementById("showAll");
const loadingProduct = document.getElementById("loadingProduct");
const productList = document.getElementById("productList");
const showMenBtn = document.getElementById("showMen");
const showWomenBtn = document.getElementById("showWomen");
const showJewelryBtn = document.getElementById("showJewelry");

let ProductCollection = [];

const fetchProducts = async () => {
  try {
    const response = await fetch(" https://fakestoreapi.com/products");

    if (!response.ok) {
      throw new Error("something went wrong");
    }
    const data = await response.json();

    ProductCollection = data;

    loadingProduct.classList.add("hidden");
    console.log(ProductCollection);

    renderProducts(ProductCollection);
  } catch (Error) {
    console.error(Error);
  }
};

fetchProducts();

const renderProducts = (products) => {
  productList.innerHTML = "";

  products.map((product) => {
    const productCard = document.createElement("div");

    productCard.classList.add("productCard");

    productCard.innerHTML = `
    <img src="${product.image}"/>
    <h1>${product.title}</h1>
    <p>$${product.price}</p>`;

    productList.appendChild(productCard);
  });
};

showAllBtn.addEventListener("click", () => {
  renderProducts(ProductCollection);
});

showMenBtn.addEventListener("click", () => {
  const filtered = ProductCollection.filter(
    (product) => product.category == "men's clothing",
  );
  renderProducts(filtered);
});

showWomenBtn.addEventListener("click", () => {
  const filtered = ProductCollection.filter(
    (product) => product.category == "women's clothing",
  );
  renderProducts(filtered);
});

showJewelryBtn.addEventListener("click", () => {
  const filtered = ProductCollection.filter(
    (product) => product.category == "jewelery",
  );
  renderProducts(filtered);
});
