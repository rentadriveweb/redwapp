import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { StickyCtaComponent } from './components/sticky-cta/sticky-cta.component';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, NavbarComponent, FooterComponent, StickyCtaComponent],
    templateUrl: './app.component.html'
})
export class AppComponent {}
