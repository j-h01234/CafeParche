import { Component } from '@angular/core';
import { BUSINESS_INFO } from '../../shared/business-info';

@Component({
  selector: 'app-location',
  imports: [],
  templateUrl: './location.html',
  styleUrl: './location.css'
})
export class Location {
  protected readonly address = BUSINESS_INFO.address;
  protected readonly hours = BUSINESS_INFO.hours;
}
