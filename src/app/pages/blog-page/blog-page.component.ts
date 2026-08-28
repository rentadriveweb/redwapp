import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../services/seo.service';

@Component({
    selector: 'app-blog-page',
    imports: [RouterLink],
    templateUrl: './blog-page.component.html'
})
export class BlogPageComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.setPage({
      title: 'Blog — Rent A Drive Bangalore',
      description: 'Travel tips, fleet updates, and news from Rent A Drive Bangalore. Coming soon.',
      path: '/blog'
    });
  }
}
