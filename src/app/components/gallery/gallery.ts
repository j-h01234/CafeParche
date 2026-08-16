import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class Gallery {
  protected readonly photos: string[] = [
    'foto: interior 1',
    'foto: interior 2',
    'foto: barra',
    'foto: mesa exterior'
  ];
}
