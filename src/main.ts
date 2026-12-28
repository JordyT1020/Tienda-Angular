import { bootstrapApplication } from "@angular/platform-browser";
import { Component } from "@angular/core";
import { ListaProductos } from "./app/lista-productos/lista-productos";
@Component({
  selector: "app-root",
  standalone: true,
  imports: [ListaProductos],
  template: "<app-lista-productos />",
})
class App {}
bootstrapApplication(App).catch(console.error);
