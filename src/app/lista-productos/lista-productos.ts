import { Component } from "@angular/core";
import { Producto } from "../producto";
import { TarjetaProducto } from "../tarjeta-producto/tarjeta-producto";
@Component({
  selector: "app-lista-productos",
  standalone: true,
  imports: [TarjetaProducto],
  templateUrl: "./lista-productos.html",
})
export class ListaProductos {
  productos: Producto[] = [
    { id: 1, nombre: "Teclado mecánico", precio: 49.9, stock: 2 },
    { id: 2, nombre: "Mouse inalámbrico", precio: 19.5, stock: 8 },
    { id: 3, nombre: "Audífonos Bluetooth", precio: 64.9, stock: 5 },
    { id: 4, nombre: "Monitor de 24 pulgadas", precio: 165, stock: 0 },
    { id: 5, nombre: "Laptop de 14 pulgadas", precio: 720, stock: 3 },
    { id: 6, nombre: "Cámara web HD", precio: 44.9, stock: 6 },
    { id: 7, nombre: "Disco SSD portátil", precio: 79, stock: 4 },
    { id: 8, nombre: "Parlante compacto", precio: 32.5, stock: 1 },
  ];
  compras = 0;
  mensaje = "";
  filtro = "Todos";
  filtros = ["Todos", "Disponibles", "Agotados"];
  get visibles() {
    return this.productos.filter(
      (p) =>
        this.filtro === "Todos" ||
        (this.filtro === "Disponibles" ? p.stock > 0 : p.stock === 0),
    );
  }
  descontarStock(id: number) {
    const producto = this.productos.find((p) => p.id === id);
    if (!producto || producto.stock <= 0) return;
    producto.stock--;
    this.compras++;
    this.mensaje =
      producto.nombre +
      " · " +
      (producto.stock === 0 ? "Agotado" : "Stock: " + producto.stock);
  }
}
