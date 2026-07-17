import { Component } from '@angular/core';
import { CONTACT, SERVICES } from '../../shared/site-data';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-services',
  imports: [Icon],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  readonly contact = CONTACT;
  readonly services = SERVICES;
}
