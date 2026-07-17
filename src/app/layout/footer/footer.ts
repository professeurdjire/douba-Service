import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, SERVICES } from '../../shared/site-data';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly contact = CONTACT;
  readonly services = SERVICES;
  readonly year = new Date().getFullYear();
}
