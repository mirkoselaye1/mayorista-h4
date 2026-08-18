fetch("../data/productos.json")
    .then(response => response.json())
    .then(productos => {

        const contenedor = document.querySelector(".contenedor-productos");

        let carrito = [];

        productos.forEach(producto => {

            const tarjeta = document.createElement("article");

            tarjeta.classList.add("card-producto");

            tarjeta.innerHTML = `
                <img src="../img/productos/${producto.imagen}" alt="${producto.nombre}">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <p>$${producto.precio}</p>
                <button class="btn-agregar" data-producto="${producto.nombre}">
                    Agregar al carrito
                </button>
            `;

            contenedor.appendChild(tarjeta);
        });

        const seccionCarrito = document.createElement("section");

        seccionCarrito.classList.add("carrito");

        seccionCarrito.innerHTML = `
            <h2>Carrito de compras</h2>
            <div class="lista-carrito"></div>
            <p class="total-carrito">Total: $0</p>
            <button class="btn-finalizar">Finalizar compra</button>
        `;

        contenedor.parentElement.appendChild(seccionCarrito);

        const listaCarrito = seccionCarrito.querySelector(".lista-carrito");
        const totalCarrito = seccionCarrito.querySelector(".total-carrito");
        const botonFinalizar = seccionCarrito.querySelector(".btn-finalizar");

        function actualizarCarrito() {

            listaCarrito.innerHTML = "";

            let total = 0;

            carrito.forEach(nombreProducto => {

                const producto = productos.find(
                    producto => producto.nombre === nombreProducto
                );

                if (producto) {

                    const item = document.createElement("p");

                    item.textContent = `${producto.nombre} - $${producto.precio}`;

                    listaCarrito.appendChild(item);

                    total += Number(producto.precio);
                }
            });

            totalCarrito.textContent = `Total: $${total}`;
        }

        const botonesAgregar = document.querySelectorAll(".btn-agregar");

        botonesAgregar.forEach(boton => {

            boton.addEventListener("click", () => {

                const nombreProducto = boton.dataset.producto;

                carrito.push(nombreProducto);

                actualizarCarrito();

                Swal.fire({
                    title: "Producto agregado",
                    text: `${nombreProducto} fue agregado al carrito.`,
                    icon: "success",
                    confirmButtonText: "Aceptar"
                });
            });
        });

                botonFinalizar.addEventListener("click", () => {

            if (carrito.length === 0) {

                Swal.fire({
                    title: "Carrito vacío",
                    text: "Agregá al menos un producto antes de finalizar.",
                    icon: "warning",
                    confirmButtonText: "Aceptar"
                });

                return;
            }

            let total = 0;

            carrito.forEach(nombreProducto => {

                const producto = productos.find(
                    producto => producto.nombre === nombreProducto
                );

                if (producto) {
                    total += Number(producto.precio);
                }
            });

            const totalCompra = total;

            carrito = [];

            actualizarCarrito();

            Swal.fire({
                title: "¡Compra realizada!",
                text: `El total de tu compra fue de $${totalCompra}.`,
                icon: "success",
                confirmButtonText: "Aceptar"
            });

        });

    })
    .catch(() => {

        const mensaje = document.createElement("p");

        mensaje.textContent = "No se pudieron cargar los productos.";

        document.body.appendChild(mensaje);
    });