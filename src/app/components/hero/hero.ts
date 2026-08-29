import { Component } from '@angular/core';
import { BUSINESS_INFO } from '../../shared/business-info';

interface CorkPhoto {
  positionClass: string;
  src: string;
  alt: string;
  caption: string;
}

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {
  protected readonly whatsappLink = BUSINESS_INFO.whatsappLink;
  protected readonly neighborhood = BUSINESS_INFO.neighborhood;

  protected readonly photos: CorkPhoto[] = [
    {
      positionClass: 'p1',
      src: 'images/hero-amigos-mesa.jpg',
      alt: 'Amigos compartiendo tintos alrededor de una mesa',
      caption: 'sábado en la tarde'
    },
    {
      positionClass: 'p2',
      src: 'images/hero-cafe-torta.jpg',
      alt: 'Café y torta servidos en la mesa',
      caption: 'el combo de siempre'
    },
    {
      positionClass: 'p3',
      src: 'images/hero-fachada.jpg',
      alt: 'Fachada acogedora de un café de barrio, con plantas y mesas afuera',
      caption: 'nuestra puerta'
    },
    {
      positionClass: 'p4',
      src: 'images/hero-risas-grupo.jpg',
      alt: 'Grupo de amigos riendo alrededor de la mesa',
      caption: 'un parche cualquiera'
    }
  ];
}
