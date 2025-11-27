import { Component, Input } from '@angular/core';
import { Producto } from '../../interfaces/product.interface';
import { CurrencyPipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'comanda',
  imports: [CurrencyPipe],
  templateUrl: './comanda.component.html',
  styleUrl: './comanda.component.css'
})
export class ComandaComponent {

  @Input() products: Producto[] = [];

  calcularTotal() {
    let total = 0;
    for (let prod of this.products) {
      total = total + (prod.precio * prod.cantidad!);
    }
    return total;
  }

  calcularTotalV2() {
    return this.products.reduce((total, prod) => total + (prod.precio * prod.cantidad!), 0);
  }

  onClickDelete($index: number) {
    if (this.products[$index].cantidad === 1) {
      this.products.splice($index, 1);
    } else {
      this.products[$index].cantidad!--;
    }
  }

}
