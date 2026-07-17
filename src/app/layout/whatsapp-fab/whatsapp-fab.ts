import { Component } from '@angular/core';
import { CONTACT } from '../../shared/site-data';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-whatsapp-fab',
  imports: [Icon],
  template: `
    <a
      [href]="contact.whatsappUrl"
      target="_blank"
      rel="noopener"
      class="fab-whatsapp"
      aria-label="Contacter sur WhatsApp"
    >
      <app-icon name="whatsapp" [size]="28" />
    </a>
  `,
})
export class WhatsappFab {
  readonly contact = CONTACT;
}
