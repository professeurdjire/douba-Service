import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT, GALLERY, SERVICES, TESTIMONIALS } from '../../shared/site-data';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  readonly contact = CONTACT;
  readonly services = SERVICES;
  readonly testimonials = TESTIMONIALS.slice(0, 3);
  readonly gallery = GALLERY.slice(0, 6);

  readonly advantages = [
    { icon: 'bolt', title: 'Rapide', text: 'Intervention express et délais courts.' },
    { icon: 'truck', title: 'Mobile', text: 'Nous venons chez vous ou au bureau.' },
    { icon: 'sparkles', title: 'Qualité pro', text: 'Équipements et produits professionnels.' },
    {
      icon: 'shield-check',
      title: 'Fiable',
      text: 'Vos biens en sécurité, garantie satisfaction.',
    },
  ];

  readonly steps = [
    { n: 1, title: 'Commande', text: 'Réservez via WhatsApp, téléphone ou formulaire.' },
    {
      n: 2,
      title: 'Collecte / Intervention',
      text: 'Nous récupérons vos articles ou intervenons sur site.',
    },
    { n: 3, title: 'Traitement', text: 'Nettoyage professionnel selon la prestation.' },
    { n: 4, title: 'Livraison', text: 'Vos articles ou espaces sont prêts, impeccables.' },
  ];
}
