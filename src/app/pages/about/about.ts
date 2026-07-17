import { Component } from '@angular/core';
import { CONTACT } from '../../shared/site-data';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-about',
  imports: [Icon],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly contact = CONTACT;

  readonly values = [
    { icon: 'bolt', title: 'Rapidité', text: 'Une intervention express, des délais tenus.' },
    { icon: 'handshake', title: 'Fiabilité', text: 'Un partenaire de confiance pour vos biens.' },
    { icon: 'gem', title: 'Qualité', text: 'Des standards professionnels sans compromis.' },
    { icon: 'smartphone', title: 'Accessibilité', text: 'Une commande simple, en quelques clics.' },
  ];
}
