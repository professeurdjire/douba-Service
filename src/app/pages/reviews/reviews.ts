import { Component } from '@angular/core';
import { CONTACT, TESTIMONIALS } from '../../shared/site-data';

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.html',
  styleUrl: './reviews.scss'
})
export class Reviews {
  readonly contact = CONTACT;
  readonly testimonials = TESTIMONIALS;

  range(n: number): number[] {
    return Array.from({ length: n });
  }
}
