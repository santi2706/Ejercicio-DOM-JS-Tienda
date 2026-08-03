// Lista de productos disponibles
const productos = [
  { nombre: "Camisa", precio: 20000 },
  { nombre: "Pantalón", precio: 35000 },
  { nombre: "Zapatos", precio: 50000 }
];

const productosDiv = document.getElementById("productos");
const carritoDiv = document.getElementById("carrito");
const totalP = document.getElementById("total");

let total = 0;

// Mostrar productos disponibles
productos.forEach((prod) => {
  const prodDiv = document.createElement("div");
  prodDiv.classList.add("producto");
  prodDiv.innerHTML = `
    <h3>${prod.nombre}</h3>
    <p>Precio: $${prod.precio}</p>
    <button>Agregar al carrito</button>
  `;

  const boton = prodDiv.querySelector("button");
  boton.addEventListener("click", () => {
    agregarAlCarrito(prod);
  });

  productosDiv.appendChild(prodDiv);
});

// Función para agregar al carrito
function agregarAlCarrito(prod) {
  const item = document.createElement("div");
  item.classList.add("producto");
  item.textContent = `${prod.nombre} - $${prod.precio}`;
  carritoDiv.appendChild(item);

  total += prod.precio;
  totalP.textContent = "Total: $" + total;
}
