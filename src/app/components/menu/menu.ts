import { Component } from '@angular/core';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  imgSrc: string;
  imgAlt: string;
  tag?: string;
}

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {
  protected readonly items: MenuItem[] = [
    { name: 'Tinto de la casa', description: 'Café de origen antioqueño, tostado suave.', price: '$6.000', imgSrc: 'images/menu-tinto.jpg', imgAlt: 'Tinto servido en una taza de barro roja', tag: 'favorito' },
    { name: 'Chocolate completo', description: 'Con queso y almojábana, para compartir.', price: '$12.000', imgSrc: 'images/menu-chocolate.jpg', imgAlt: 'Chocolate caliente acompañado de pan' },
    { name: 'Torta del día', description: 'Receta casera, cambia cada semana.', price: '$8.000', imgSrc: 'images/menu-torta.jpg', imgAlt: 'Porción de torta de chocolate casera' },
    { name: 'Frappé de parche', description: 'Café frío, dulce, para tardes calurosas.', price: '$10.000', imgSrc: 'images/menu-frappe.jpg', imgAlt: 'Café frío con hielo servido en vaso' },
    { name: 'Sanduche de la casa', description: 'Pan artesanal, para picar entre café y café.', price: '$14.000', imgSrc: 'images/menu-sanduche.jpg', imgAlt: 'Sanduche artesanal con jamón, queso y vegetales' },
    { name: 'Tabla para parchar', description: 'Quesos, embutidos y pan, pensada para compartir.', price: '$32.000', imgSrc: 'images/menu-tabla.jpg', imgAlt: 'Tabla de quesos para compartir', tag: 'para 2+' }
  ];
}
