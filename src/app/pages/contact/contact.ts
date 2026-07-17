import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CONTACT, SERVICES } from '../../shared/site-data';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  readonly contact = CONTACT;
  readonly services = SERVICES;

  readonly sent = signal(false);
  private readonly platformId = inject(PLATFORM_ID);

  form = {
    name: '',
    phone: '',
    service: '',
    address: '',
    message: '',
  };

  submit() {
    const text = encodeURIComponent(
      `Bonjour Douba Service,\n` +
        `Nom : ${this.form.name}\n` +
        `Téléphone : ${this.form.phone}\n` +
        `Service : ${this.form.service}\n` +
        `Adresse : ${this.form.address}\n` +
        `Message : ${this.form.message}`,
    );
    const url = `https://wa.me/${this.contact.whatsapp}?text=${text}`;
    if (isPlatformBrowser(this.platformId)) {
      window.open(url, '_blank');
    }
    this.sent.set(true);
  }
}
