const API = "https://dummyjson.com/products";

const grid = document.getElementById("productos");
const detalle = document.getElementById("detalle");
const btnVolver = document.getElementById("btnVolver");
const buscador = document.getElementById("buscador");

let productosGlobal = [];

// Elementos detalle
const dTitle = document.getElementById("d-title");
const dImg = document.getElementById("d-img");
const dDesc = document.getElementById("d-description");
const dPrice = document.getElementById("d-price");
const dBrand = document.getElementById("d-brand");
const dCategory = document.getElementById("d-category");
const dRating = document.getElementById("d-rating");
const dStock = document.getElementById("d-stock");

// Cargar productos
fetch(API)
    .then(res => res.json())
    .then(data => {
        productosGlobal = data.products;
        cargarProductos(productosGlobal);
    });

function cargarProductos(productos) {
    grid.innerHTML = "";
    productos.forEach(p => {
        grid.innerHTML += `
            <div class="card" data-id="${p.id}">
                <h3>${p.title}</h3>
                <img src="${p.thumbnail}">
                <p><strong>Precio:</strong> $${p.price}</p>
                <p><strong>Categoría:</strong> ${p.category}</p>
                <p><strong>Rating:</strong> ${p.rating}</p>
            </div>
        `;
    });

    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("click", () => {
            mostrarDetalle(card.dataset.id);
        });
    });
}

buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();
    const filtrados = productosGlobal.filter(p =>
        p.title.toLowerCase().includes(texto)
    );
    cargarProductos(filtrados);
});

// Mostrar detalle
function mostrarDetalle(id) {
    fetch(`${API}/${id}`)
        .then(res => res.json())
        .then(p => {
            grid.classList.add("oculto");
            detalle.classList.remove("oculto");

            dTitle.textContent = p.title;
            dImg.src = p.thumbnail;
            dDesc.textContent = p.description;
            dPrice.textContent = p.price;
            dBrand.textContent = p.brand;
            dCategory.textContent = p.category;
            dRating.textContent = p.rating;
            dStock.textContent = p.stock;
        });
}

// Volver
btnVolver.addEventListener("click", () => {
    detalle.classList.add("oculto");
    grid.classList.remove("oculto");
});
