import { Component } from '@angular/core';

interface CorkPhoto {
  positionClass: string;
  label: string;
  caption: string;
}

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero {
  protected readonly photos: CorkPhoto[] = [
    { positionClass: 'p1', label: 'foto: amigos en mesa', caption: 'sábado en la tarde' },
    { positionClass: 'p2', label: 'foto: café + torta', caption: 'el combo de siempre' },
    { positionClass: 'p3', label: 'foto: fachada', caption: 'nuestra puerta' },
    { positionClass: 'p4', label: 'foto: risas en grupo', caption: 'un parche cualquiera' }
  ];
}
