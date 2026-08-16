import { Component } from '@angular/core';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  thumbLabel: string;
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
    { name: 'Tinto de la casa', description: 'Café de origen antioqueño, tostado suave.', price: '$6.000', thumbLabel: 'foto: tinto especial', tag: 'favorito' },
    { name: 'Chocolate completo', description: 'Con queso y almojábana, para compartir.', price: '$12.000', thumbLabel: 'foto: chocolate santafereño' },
    { name: 'Torta del día', description: 'Receta casera, cambia cada semana.', price: '$8.000', thumbLabel: 'foto: postre casero' },
    { name: 'Frappé de parche', description: 'Café frío, dulce, para tardes calurosas.', price: '$10.000', thumbLabel: 'foto: café frío' },
    { name: 'Sanduche de la casa', description: 'Pan artesanal, para picar entre café y café.', price: '$14.000', thumbLabel: 'foto: sanduche' },
    { name: 'Tabla para parchar', description: 'Quesos, embutidos y pan, pensada para compartir.', price: '$32.000', thumbLabel: 'foto: tabla de picar', tag: 'para 2+' }
  ];
}
