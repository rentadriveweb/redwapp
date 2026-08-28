import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';

interface BelieveItem {
  icon: string;
  text: string;
}

@Component({
    selector: 'app-we-believe',
    imports: [CommonModule, NgOptimizedImage],
    templateUrl: './we-believe.component.html'
})
export class WeBelieveComponent {
  private readonly base = 'assets/images';

  items: BelieveItem[] = [
    { icon: `${this.base}/believe-01.jpeg`, text: 'In Providing a Comfortable Travel with detailed and thorough planning.' },
    { icon: `${this.base}/believe-02.jpeg`, text: 'In an Error-free manner' },
    { icon: `${this.base}/believe-03.jpeg`, text: 'In Entire Spectrum of Vehicles for Executive commute' },
    { icon: `${this.base}/believe-04.jpeg`, text: 'In precise Routing and Scheduling' },
    { icon: `${this.base}/believe-05.jpeg`, text: 'In prompt Administrative and Back-up services' },
    { icon: `${this.base}/believe-06.jpeg`, text: 'In strict Schedule Adherence' },
    { icon: `${this.base}/believe-07.jpeg`, text: 'In ensuring round-the-clock monitoring of services' },
    { icon: `${this.base}/believe-08.jpeg`, text: 'Simplicity and Transparency in billings' }
  ];
}
