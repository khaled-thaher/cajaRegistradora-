import { Component } from '@angular/core';
import { Producto } from './interfaces/product.interface';
import { ProductListComponent } from "./components/product-list/product-list.component";
import { ComandaComponent } from "./components/comanda/comanda.component";

@Component({
  selector: 'app-root',
  imports: [ProductListComponent, ComandaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  arrComida: Producto[];
  arrBebida: Producto[];

  arrComanda: Producto[] = [];

  constructor() {
    this.arrComida = [
      { nombre: 'Paella', imagen: 'https://nomen.es/wp-content/uploads/2020/09/trucos-paella-perfecta.jpg', precio: 12.90 },
      { nombre: 'Cocido', imagen: 'https://i.blogs.es/d67ec6/cocido_madrileno-copia/450_1000.jpg', precio: 11 },
      { nombre: 'Macarrones con tomate', imagen: 'https://www.rebanando.com/uploads/media/maxresdefault-jpg-19.jpeg', precio: 6.50 },
      { nombre: 'Cazón', imagen: 'https://lacocinademasito.com/wp-content/uploads/2019/12/Cazon-en-adobo-2.jpg', precio: 7.90 },
    ];

    this.arrBebida = [
      { nombre: 'Coca-cola', imagen: 'https://www.topdrinks.es/pub/media/catalog/product/1/9/199.jpg', precio: 2.50 },
      { nombre: 'Fanta Naranja', imagen: 'https://fenicia.es/wp-content/uploads/2020/04/fanta-naranja.jpg', precio: 2.23 },
      { nombre: 'Cerveza', imagen: 'https://www.lavanguardia.com/files/og_thumbnail/uploads/2021/08/11/6113832151c5c.jpeg', precio: 1.80 },
      { nombre: 'Agua', imagen: 'https://folder.es/41611-large_default/caja-de-35-botellas-de-agua-nestle-aquarel-033l.jpg', precio: 1.20 },
    ];
  }

  onProductSelected($event: Producto) {
    /* 
    Miro en la lista de productos si está insertado
    (Busco por nombre - find - retorna un obj o null)
    Si está insertado (Si retorna un obj)
        Aumento en uno la cantidad
    Si no (retorna null)
        Agrego el producto a la lista
    */

    const product = this.arrComanda.find(prod => prod.nombre === $event.nombre);
    if (product) {
      if (product.cantidad) product.cantidad++;
    } else {
      $event.cantidad = 1;
      this.arrComanda.push($event);
    }

  }

}
