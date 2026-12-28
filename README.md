# Nexo · Catálogo de productos

Proyecto de Angular 21. El catálogo contiene ocho productos locales. No requiere API ni base de datos. Al recargar la página se recuperan las cantidades iniciales.

## Inicio en Windows

Con Node.js 24 y npm instalados, abre en Visual Studio Code la carpeta que contiene package.json. En la terminal ejecuta:

```powershell
npm ci
npm start
```

Abre http://localhost:4201/ y usa Ctrl+C para detener el servidor. Para compilar usa `npm run build`.

## Prueba

El monitor empieza agotado. Compra el teclado dos veces y verifica que el stock pase de 2 a 1 y después a Agotado. El botón se desactiva y el contador muestra dos compras. El filtro Agotados debe mostrar el teclado y el monitor.

## Componentes

- src/main.ts inicia la aplicación con app-lista-productos.
- lista-productos administra el arreglo y descuenta el stock al recibir el ID de una compra.
- tarjeta-producto recibe el producto por @Input() y emite el ID mediante @Output().

