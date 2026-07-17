import { Component } from '@angular/core';
import { CONTACT } from '../../shared/site-data';

@Component({
  selector: 'app-how-it-works',
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.scss'
})
export class HowItWorks {
  readonly contact = CONTACT;

  readonly steps = [
    {
      n: 1,
      title: 'Commande',
      text: 'Vous nous contactez via WhatsApp, téléphone ou notre formulaire. Nous validons ensemble le service, l’adresse et l’horaire.',
      icon: '📱'
    },
    {
      n: 2,
      title: 'Collecte ou intervention',
      text: 'Pour le pressing : nous venons récupérer vos articles. Pour le nettoyage : notre équipe arrive sur site, prête et équipée.',
      icon: '🚚'
    },
    {
      n: 3,
      title: 'Traitement professionnel',
      text: 'Lavage, repassage, désinfection, polissage… Chaque prestation est réalisée selon des standards professionnels.',
      icon: '✨'
    },
    {
      n: 4,
      title: 'Livraison & satisfaction',
      text: 'Vos articles sont livrés impeccables, ou vos espaces remis prêts à l’usage. Satisfaction garantie.',
      icon: '✅'
    }
  ];
}
