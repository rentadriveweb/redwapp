import { Component, OnInit } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { ServicesHighlightComponent } from '../../components/services-highlight/services-highlight.component';
import { PopularCarsComponent } from '../../components/popular-cars/popular-cars.component';
import { WhyChooseComponent } from '../../components/why-choose/why-choose.component';
import { CtaBannerComponent } from '../../components/cta-banner/cta-banner.component';
import { SeoService } from '../../services/seo.service';

@Component({
    selector: 'app-home-page',
    imports: [
        HeroComponent, ServicesHighlightComponent, PopularCarsComponent, WhyChooseComponent,
        CtaBannerComponent
    ],
    templateUrl: './home-page.component.html'
})
export class HomePageComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.setPage({
      title: 'Rent A Drive — Chauffeur-Driven Car & Bus Rental in Bangalore',
      description:
        "Bangalore's chauffeur-driven car rental service since 2003. 150+ cars and buses, " +
        '50+ rental stations across 20 Indian cities. Corporate, leisure, and long-term mobility.',
      path: '/'
    });
  }
}
