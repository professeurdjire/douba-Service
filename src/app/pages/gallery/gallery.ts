import { Component, computed, signal } from '@angular/core';
import { GALLERY } from '../../shared/site-data';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss'
})
export class Gallery {
  readonly filter = signal<string>('Tous');
  readonly tags = ['Tous', 'Pressing', 'Maison', 'Bureau', 'Véhicule'];

  readonly items = computed(() => {
    const f = this.filter();
    return f === 'Tous' ? GALLERY : GALLERY.filter((g) => g.tag === f);
  });

  setFilter(t: string) {
    this.filter.set(t);
  }
}
