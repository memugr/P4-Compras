class Producto {
  constructor(nombre, precio, cantidad) {
    this.nombre = nombre;
    this.precio = precio;
    this.cantidad = cantidad;
  }

  calcularTotal() {
    return this.precio * this.cantidad;
  }
}

class Carrito {
  constructor() {
    this.productos = [];
  }

  agregarProducto(producto) {
    this.productos.push(producto);
  }

  calcularTotalCarrito() {
    return this.productos.reduce(
      (total, producto) => total + producto.calcularTotal(),
      0,
    );
  }

  vaciarCarrito() {
    this.productos = [];
  }
}

/**
 * Clase Usuario: representa a un usuario que puede agregar productos a su carrito y finalizar compras
 */
class Usuario {

  /**
   * Crea una instancia de Usuario
   * @param {string} nombre
   * @param {string} correo
   * @memberof Usuario
   */
  constructor(nombre, correo) {
    this.nombre = nombre;
    this.correo = correo;
    this.carrito = new Carrito();
  }

  /**
   * Agrega un producto al carrito del usuario
   *
   * @param {Producto} producto Producto a agregar al carrito
   * @memberof Usuario
   */
  agregarProductoAlCarrito(producto) {
    this.carrito.agregarProducto(producto);
  }

  /**
   * Finaliza la compra del usuario: calculando el total y vaciando el carrito
   *
   * @memberof Usuario
   */
  finalizarCompra() {
    const total = this.carrito.calcularTotalCarrito();
    console.log(
      `Usuario ${this.nombre} ha realizado una compra por un total de ${total}€`,
    );
    this.carrito.vaciarCarrito();
  }
}

const producto1 = new Producto("Laptop", 1200, 1);
const producto2 = new Producto("Mouse", 20, 2);

const usuario = new Usuario("Juan", "juan@example.com");

usuario.agregarProductoAlCarrito(producto1);
usuario.agregarProductoAlCarrito(producto2);

usuario.finalizarCompra();
