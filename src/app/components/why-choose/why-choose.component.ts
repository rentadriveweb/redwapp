import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

interface WhyItem {
  icon: string;
  title: string;
  text: string;
}

@Component({
    selector: 'app-why-choose',
    imports: [CommonModule, NgOptimizedImage],
    templateUrl: './why-choose.component.html'
})
export class WhyChooseComponent {
  private readonly base = 'assets/images';

  items: WhyItem[] = [
    { icon: `${this.base}/why-rotor.png`, title: 'Reliable Process', text: 'Reliable, Flexible, Secure, supported by a Unique Process.' },
    { icon: `${this.base}/why-shocks.png`, title: 'Customized Fleet', text: 'Fleet solutions focused on your requirement and budget.' },
    { icon: `${this.base}/why-tyre.png`, title: '24/7 Support', text: '24 X 7 Helpline and Support Service.' },
    { icon: `${this.base}/why-ac.png`, title: 'Quick Replacement', text: 'High bench strength of cars and chauffeurs for quick replacement.' }
  ];
}
