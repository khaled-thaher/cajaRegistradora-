# Caja Registradora

![alt text](<CleanShot 2025-03-25 at 12.38.04.png>)

## Configuraciones iniciales

- Instalación de bootstrap
- Creación de interfaces:

```ts
export interface Product {
    name: string;
    image: string;
    price: number;
}
```

## Componente ProductList

- OBJETIVO: Recibe un array de productos y los muestra de manera ordenada. Aparte, recibe también un título para la lista. Cuando pulsamos en uno de los productos, muestra por consola dicho producto

```html
<product-list title="Comida" [products]="arrComida"></product-list>
<product-list title="Bebida" [products]="arrBebida"></product-list>
```

1. Creación del componente. Modificación del selector
2. Creación de los @Input: title y products
3. Maqueta el componente a partir de sus propiedades
4. Cuando pulso en algún producto, mostrar sus datos por consola

- Emitir la información del producto pulsado al componente padre
    - ¿Sé cuándo se ha pulsado un producto? SÍ - onClick
    - ¿Cómo emito información de un componente hijo a un componente padre? - @Output

## Componente Comanda

- OBJETIVO: Recibe un array de productos y muestra dichos productos con sus precios

```html
<comanda [products]="arrComanda"></comanda>
```

1. Creación del componente. Modificación del selector
2. Creación del @Input
3. Maquetar la lista de productos

BONUS

- Dentro del componente Comanda, calculamos el total del precio de todos los productos seleccionados
- Cuando pulse uno de los elementos de la lista del componente Comanda, que se borre. 
- [ChatGPT] ¿Cómo podemos hacer para que en la comanda no salgan los productos repetidos?

