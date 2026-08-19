import { Component } from '@angular/core';

interface GalleryPhoto {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class Gallery {
  protected readonly photos: GalleryPhoto[] = [
    { src: 'images/gallery-interior-1.jpg', alt: 'Interior acogedor de CaféParche con mesas de madera' },
    { src: 'images/gallery-interior-2.jpg', alt: 'Rincón con plantas y espejo vintage' },
    { src: 'images/gallery-barra.jpg', alt: 'Barra con máquina de espresso' },
    { src: 'images/gallery-mesa-exterior.jpg', alt: 'Mesas exteriores rodeadas de plantas' }
  ];
}
