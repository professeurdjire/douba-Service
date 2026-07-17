import { Component } from '@angular/core';
import { CONTACT, ZONES } from '../../shared/site-data';

@Component({
  selector: 'app-zone',
  templateUrl: './zone.html',
  styleUrl: './zone.scss'
})
export class Zone {
  readonly contact = CONTACT;
  readonly zones = ZONES;
}
