//========== Nombre: Fatima Segura Romero ============//
//========== Asignarura: Prog. y diseño de app ============//

// Este archivo contiene el código de Javascript del proyecto Paper Moon,//
// que es un desarrollo web para una cafeteria online//


// primero vamos a darle movimiento al carousel //
const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform =`translateX(-${currentSlide * 100}%)`;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();

// Clasificador de productos //
const menuPAPERMOON = [
    {
      id: 1,
      nombre: "Rol de canela",
      categoria: "Postres",
      image:"img/POSTRE1.jpg",
      etiqueta: "Postres",
      descripcion: "Suave, dulce y con glaseado.",
      precio: 80
    },
    {
      id: 2,
      nombre: "Flan",
      categoria: "Postres",
      image:"img/POSTRE2.jpg",
      etiqueta: "Postres",
      descripcion: "Cremoso con caramelo.",
      precio: 45
    },
    {
      id: 3,
      nombre: "Tarta de frutos rojos",
      categoria: "Postres",
      etiqueta: "Postres",
      image:"img/POSTRE3.jpg",
      descripcion: "Crujiente y con frutos frescos.",
      precio: 65
    },
    {
      id: 4,
      nombre: "Muffin de chocolate",
      categoria: "Postres",
      etiqueta: "Postres",
      image:"img/POSTRE4.jpg",
      descripcion: "Esponjoso y chocolatoso.",
      precio: 45
    },
    {
      id: 5,
      nombre: "Waffle",
      categoria: "Postres",
      etiqueta: "Postres",
      image:"img/POSTRE5.jpg",
      descripcion: "Doradito con miel y fruta.",
      precio: 65
    },
    {
      id: 6,
      nombre: "Chocolatín relleno de chocolate",
      categoria: "Postres",
      etiqueta: "Postres",
      image:"img/POSTRE6.jpg",
      descripcion: "Hojaldre relleno de chocolate.",
      precio: 40
    },


    {
      id: 7,
      nombre: "Chocolate caliente",
      categoria: "Bebidas",
      image:"img/BEBIDA1.jpg",
      etiqueta: "Bebidas",
      descripcion: "Cremoso y reconfortante.",
      precio: 55
    },
    {
      id: 8,
      nombre: "Chocolate frío",
      categoria: "Bebidas",
      image:"img/BEBIDA2.jpg",
      etiqueta: "Bebidas",
      descripcion: "Chocolate con leche y hielo.",
      precio: 60
    },
    {
      id: 9,
      nombre: "Café americano",
      categoria: "Bebidas",
      etiqueta: "Bebidas",
      image:"img/BEBIDA3.jpg",
      descripcion: "Café clásico recién preparado.",
      precio: 40
    },
    {
      id: 10,
      nombre: "Té",
      categoria: "Bebidas",
      etiqueta: "Bebidas",
      image:"img/BEBIDA4.jpg",
      descripcion: "Infusión caliente a elegir.",
      precio: 35
    },
    {
      id: 11,
      nombre: "Matcha",
      categoria: "Bebidas",
      etiqueta: "Bebidas",
      image:"img/BEBIDA5.jpg",
      descripcion: "Matcha suave con leche.",
      precio: 65
    },
    {
      id: 12,
      nombre: "Malteada",
      categoria: "Bebidas",
      etiqueta: "Bebidas",
      image:"img/BEBIDA6.jpg",
      descripcion: "Cremosa y refrescante.",
      precio: 70
    },


    {
      id: 13,
      nombre: "Croissant de jamón",
      categoria: "Alimentos",
      image:"img/COMIDA1.jpg",
      etiqueta: "Alimentos",
      descripcion: "Hojaldre con jamón y queso.",
      precio: 75
    },
    {
      id: 14,
      nombre: "Sándwich",
      categoria: "Alimentos",
      image:"img/COMIDA2.jpg",
      etiqueta: "Alimentos",
      descripcion: "Pan fresco con vegetales y queso.",
      precio: 70
    },
    {
      id: 15,
      nombre: "Ensalada con pollo",
      categoria: "Alimentos",
      etiqueta: "Alimentos",
      image:"img/COMIDA3.jpg",
      descripcion: "Fresca, ligera y deliciosa.",
      precio: 95
    },
    {
      id: 16,
      nombre: "Pasta",
      categoria: "Alimentos",
      etiqueta: "Alimentos",
      image:"img/COMIDA4.jpg",
      descripcion: "Pasta con salsa a elegir.",
      precio: 100
    },
    {
      id: 17,
      nombre: "Lasaña",
      categoria: "Alimentos",
      etiqueta: "Alimentos",
      image:"img/COMIDA5.jpg",
      descripcion: "Capas de pasta, queso y salsa.",
      precio: 120
    },
    {
      id: 18,
      nombre: "Nachos con carne",
      categoria: "Alimentos",
      etiqueta: "Alimentos",
      image:"img/COMIDA6.jpg",
      descripcion: "Totopos con queso y carne.",
      precio: 95
    },
  ];

// Filtro para los productos //
const gridProductos = document.getElementById("latona-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-backdrop");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = cargarCarrito();
let categoriaActual = "Todos";

function cargarCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem("papermoon-cart"));
    return Array.isArray(guardado) ? guardado : [];
  } catch (error) {
    return [];
  }
}


function guardarCarrito() {
  try {
    localStorage.setItem("papermoon-cart", JSON.stringify(carrito));
  } catch (error) {
    // La compra puede continuar aunque el navegador impida guardar datos locales.
  }
}


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "Todos"
      ? menuPAPERMOON
      : menuPAPERMOON.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/remolacha_hamburger.jpg";


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                data-add-cart="${producto.id}"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});

if (gridProductos) {
  gridProductos.addEventListener("click", (event) => {
    const boton = event.target.closest("[data-add-cart]");
    if (!boton) return;

    agregarAlCarrito(Number(boton.dataset.addCart));
  });
}


// 3. Funciones del carrito de compras
function abrirCarrito() {
  if (!cartDrawer) return;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  if (cartBackdrop) cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  if (!cartDrawer) return;
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  if (cartBackdrop) cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = menuPAPERMOON.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/remolacha_hamburger.jpg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  if (cartCount) cartCount.textContent = totalUnidades;
  if (cartTotal) cartTotal.textContent = `$${totalPrecio} MXN`;
  guardarCarrito();


  if (!cartItemsContainer) return;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            data-cart-action="decrease"
            data-product-id="${item.id}"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            data-cart-action="increase"
            data-product-id="${item.id}"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            data-cart-action="remove"
            data-product-id="${item.id}"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);

if (cartItemsContainer) {
  cartItemsContainer.addEventListener("click", (event) => {
    const boton = event.target.closest("[data-cart-action]");
    if (!boton) return;

    const idProducto = Number(boton.dataset.productId);
    const accion = boton.dataset.cartAction;

    if (accion === "increase") cambiarCantidad(idProducto, 1);
    if (accion === "decrease") cambiarCantidad(idProducto, -1);
    if (accion === "remove") eliminarDelCarrito(idProducto);
  });
}


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    const totalPrecio = carrito.reduce(
      (acumulado, item) => acumulado + item.precio * item.cantidad,
      0
    );
    const compra = {
      fecha: new Date().toISOString(),
      total: totalPrecio,
      productos: carrito.map((item) => ({
        id: item.id,
        nombre: item.nombre,
        precio: item.precio,
        cantidad: item.cantidad,
        subtotal: item.precio * item.cantidad
      }))
    };

    try {
      const compras = JSON.parse(localStorage.getItem("papermoon-purchases")) || [];
      compras.push(compra);
      localStorage.setItem("papermoon-purchases", JSON.stringify(compras));
    } catch (error) {
      alert("No se pudo guardar la compra en este navegador.");
      return;
    }

    alert(`¡Gracias por tu pedido en PAPER MOON! Total pagado: $${totalPrecio} MXN`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);
actualizarCarritoUI();


const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.getElementById("menu-principal");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    const estaAbierto = menuToggle.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(estaAbierto));
    mobileNav.hidden = !estaAbierto;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
}


const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();


document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") cerrarCarrito();
});
