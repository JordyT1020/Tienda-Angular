import { Component, Input, Output, EventEmitter } from "@angular/core";
import { CurrencyPipe } from "@angular/common";
import { Producto } from "../producto";
@Component({
  selector: "app-tarjeta-producto",
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: "./tarjeta-producto.html",
})
export class TarjetaProducto {
  @Input({ required: true }) producto!: Producto;
  @Output() comprar = new EventEmitter<number>();
}
