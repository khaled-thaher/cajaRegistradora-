import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Producto } from '../../interfaces/product.interface';

@Component({
  selector: 'product-list',
  imports: [],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {

  @Input() title: string = '';
  @Input() products: Producto[] = [];

  @Output() productSelected: EventEmitter<Producto> = new EventEmitter();

  onClick(prod: Producto) {
    this.productSelected.emit(prod);
  }

}
