# Carrito de Compras en JavaScript (POO)

Pequeño ejercicio en **JavaScript** orientado a objetos que modela un flujo básico de compra mediante tres clases: `Producto`, `Carrito` y `Usuario`.

## Estructura y clases

* **`Producto`**: representa un artículo con `nombre`, `precio` y `cantidad`. Incluye `calcularTotal()` para obtener el subtotal del producto (`precio * cantidad`).
* **`Carrito`**: mantiene un array `productos` y expone métodos para `agregarProducto(producto)`, sumar importes con `calcularTotalCarrito()` y limpiar el array con `vaciarCarrito()`.
* **`Usuario`**: asocia un `nombre`, un `correo` y una instancia propia de `Carrito`. Permite añadir artículos con `agregarProductoAlCarrito(producto)` y procesar el pedido mediante `finalizarCompra()`, que muestra el total por consola y vacía el carrito.

## Ejemplo de uso

El script instancia dos productos (`Laptop` y `Mouse`) y un `Usuario` (`Juan`), los añade a su carrito y ejecuta la compra:

```javascript
const producto1 = new Producto("Laptop", 1200, 1);
const producto2 = new Producto("Mouse", 20, 2);

const usuario = new Usuario("Juan", "juan@example.com");

usuario.agregarProductoAlCarrito(producto1);
usuario.agregarProductoAlCarrito(producto2);

usuario.finalizarCompra();
