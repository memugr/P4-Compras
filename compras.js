/**
 *
 * Crea la clase Producto
 * @class Producto
 */
class Producto {
  /**
   * Crea una instancia de Producto.
   * @param {*} nombre
   * @param {*} precio
   * @param {*} cantidad
   * @memberof Producto
   */
  constructor(nombre, precio, cantidad) {
    this.nombre = nombre;
    this.precio = precio;
    this.cantidad = cantidad;
  }
  
  /**
   * Calcula el total del producto multiplicando el precio por la cantidad.
   * @returns {number}
   * @memberof Producto
   */
  calcularTotal() {
    return this.precio * this.cantidad;
  }
}

/**
 * Clase que representa un carrito de compras.
 * Con las funcionalidades de agregar productos, calcular el total y vaciar el carrito.
 *
 * @class Carrito
 */
class Carrito {
  /**
   * Crea la instancia de Carrito.
   * Contiene una array de productos que se agregan al carrito.
   * @memberof Carrito
   */
  constructor() {
    this.productos = [];
  }

  /**
   *Agrega los productos al carrito.
   *
   * @param {*} producto
   * @memberof Carrito
   */
  agregarProducto(producto) {
    this.productos.push(producto);
  }

  /**
   *Hace la suma de todos los productos del carrito.
   *
   * @return {*} 
   * @memberof Carrito
   */
  calcularTotalCarrito() {
    return this.productos.reduce(
      (total, producto) => total + producto.calcularTotal(),
      0,
    );
  }

  /**
   *Vacia la array del carrito.
   *
   * @memberof Carrito
   */
  vaciarCarrito() {
    this.productos = [];
  }
}

class Usuario {
  constructor(nombre, correo) {
    this.nombre = nombre;
    this.correo = correo;
    this.carrito = new Carrito();
  }

  agregarProductoAlCarrito(producto) {
    this.carrito.agregarProducto(producto);
  }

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
