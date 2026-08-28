import { Component, OnInit } from '@angular/core';
import { AboutComponent } from '../../components/about/about.component';
import { InfrastructureComponent } from '../../components/infrastructure/infrastructure.component';
import { ClientsComponent } from '../../components/clients/clients.component';
import { SeoService } from '../../services/seo.service';

@Component({
    selector: 'app-about-page',
    imports: [AboutComponent, InfrastructureComponent, ClientsComponent],
    templateUrl: './about-page.component.html'
})
export class AboutPageComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.setPage({
      title: 'About Us — Rent A Drive Bangalore',
      description:
        "16+ years serving Bangalore's corporates and leisure travellers. Meet the founders, " +
        'our infrastructure, and the 150+ vehicle fleet behind Rent A Drive.',
      path: '/about'
    });
  }
}
