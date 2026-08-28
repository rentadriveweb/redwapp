import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-footer',
    imports: [NgOptimizedImage, RouterLink],
    templateUrl: './footer.component.html'
})
export class FooterComponent {
  year = new Date().getFullYear();
}
