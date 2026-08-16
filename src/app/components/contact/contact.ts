import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  // TODO Camilo: reemplazar por el número real en formato 57XXXXXXXXXX
  protected readonly whatsappLink =
    'https://wa.me/573000000000?text=Hola%2C%20quiero%20saber%20de%20disponibilidad%20en%20CafeParche';
  protected readonly instagramLink = 'https://instagram.com/cafeparche';
}
