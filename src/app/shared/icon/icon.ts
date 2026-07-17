import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  template: `
    <svg
      [attr.width]="size"
      [attr.height]="size"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      @switch (name) {
        @case ('truck') {
          <path d="M3 17h13V6H3z" />
          <path d="M16 10h4l3 4v3h-7" />
          <circle cx="7" cy="17.5" r="2" />
          <circle cx="18" cy="17.5" r="2" />
        }
        @case ('shirt') {
          <path d="M4 7l3-3 2 1.5a3 3 0 0 0 6 0L17 4l3 3-3 3v10H7V10L4 7z" />
        }
        @case ('home') {
          <path d="M3 11l9-8 9 8" />
          <path d="M5 9.5V21h14V9.5" />
          <path d="M10 21v-6h4v6" />
        }
        @case ('building') {
          <rect x="4" y="3" width="16" height="18" rx="1" />
          <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
          <path d="M10 21v-3h4v3" />
        }
        @case ('car') {
          <path d="M5 17h14l-1.5-6a2 2 0 0 0-2-1.5h-7a2 2 0 0 0-2 1.5L5 17z" />
          <circle cx="8" cy="17.5" r="1.5" />
          <circle cx="16" cy="17.5" r="1.5" />
          <path d="M5 17v2M19 17v2" />
        }
        @case ('star') {
          <path d="M12 3l2.6 6 6.4.5-4.9 4.3 1.5 6.3L12 17l-5.6 3.1L7.9 13.8 3 9.5l6.4-.5z" />
        }
        @case ('bolt') {
          <path d="M13 3L4 14h6l-1 7 9-11h-6z" />
        }
        @case ('shield-check') {
          <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z" />
          <path d="M9 12l2 2 4-4" />
        }
        @case ('sparkles') {
          <path d="M12 4v4M12 16v4M4 12h4M16 12h4" />
          <path d="M6.5 6.5l2 2M15.5 15.5l2 2M17.5 6.5l-2 2M8.5 15.5l-2 2" />
        }
        @case ('phone') {
          <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A14 14 0 0 1 3 6a2 2 0 0 1 2-2z" />
        }
        @case ('mail') {
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        }
        @case ('map-pin') {
          <path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
          <circle cx="12" cy="9" r="2.5" />
        }
        @case ('clock') {
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        }
        @case ('check') {
          <path d="M5 12l4 4 10-10" />
        }
        @case ('arrow-right') {
          <path d="M5 12h14M13 6l6 6-6 6" />
        }
        @case ('target') {
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" />
        }
        @case ('rocket') {
          <path d="M5 19c0-3 1-5 3-7l7-7 4 4-7 7c-2 2-4 3-7 3z" />
          <path d="M14 6l4 4" />
          <path d="M5 19l3-1M5 19l1-3" />
        }
        @case ('handshake') {
          <path d="M3 12l5-5 3 2 3-2 5 5-4 4-4-3-4 3z" />
        }
        @case ('gem') {
          <path d="M6 4h12l3 5-9 11L3 9z" />
          <path d="M3 9h18M9 4l3 5 3-5M12 9l-3 5M12 9l3 5" />
        }
        @case ('smartphone') {
          <rect x="7" y="3" width="10" height="18" rx="2" />
          <path d="M11 18h2" />
        }
        @case ('clipboard') {
          <rect x="6" y="5" width="12" height="16" rx="2" />
          <path d="M9 5V3h6v2" />
          <path d="M9 11h6M9 15h4" />
        }
        @case ('package') {
          <path d="M3 7l9-4 9 4-9 4z" />
          <path d="M3 7v10l9 4 9-4V7" />
          <path d="M12 11v10" />
        }
        @case ('whatsapp') {
          <path stroke="none" fill="currentColor" d="M20.52 3.48A11.78 11.78 0 0012.06 0C5.53 0 .22 5.3.22 11.83a11.74 11.74 0 001.6 5.93L0 24l6.4-1.68a11.81 11.81 0 005.65 1.44h.01c6.53 0 11.84-5.3 11.84-11.83a11.74 11.74 0 00-3.38-8.45zM12.06 21.7h-.01a9.83 9.83 0 01-5.01-1.37l-.36-.21-3.8 1 1.01-3.7-.23-.38a9.78 9.78 0 01-1.5-5.21c0-5.43 4.42-9.85 9.85-9.85 2.63 0 5.1 1.03 6.96 2.89a9.78 9.78 0 012.89 6.97c0 5.43-4.42 9.86-9.85 9.86zm5.4-7.36c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.93 1.15-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.34.45-.51.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.66-1.6-.9-2.18-.24-.58-.49-.5-.66-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47 0 1.46 1.06 2.87 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.75-.71 2-1.4.25-.69.25-1.27.17-1.4-.07-.13-.27-.2-.57-.35z" />
        }
        @case ('facebook') {
          <path stroke="none" fill="currentColor" d="M22 12a10 10 0 1 0-11.6 9.9v-7H8v-2.9h2.4V9.8c0-2.4 1.4-3.7 3.6-3.7 1 0 2.1.2 2.1.2v2.4h-1.2c-1.2 0-1.6.7-1.6 1.5V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" />
        }
        @case ('instagram') {
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        }
        @case ('tiktok') {
          <path stroke="none" fill="currentColor" d="M19.6 6.3a5.4 5.4 0 0 1-3.3-1.2 5.3 5.3 0 0 1-2-3.1H11v13.4a2.7 2.7 0 1 1-2-2.6V9.5a5.6 5.6 0 1 0 4.7 5.5V9.5a8 8 0 0 0 5 1.7V8a5 5 0 0 1-1.1-.1z" />
        }
      }
    </svg>
  `,
  styles: [`:host { display: inline-flex; line-height: 0; }`]
})
export class Icon {
  @Input() name = '';
  @Input() size = 24;
}
