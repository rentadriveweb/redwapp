import { Component, OnInit } from '@angular/core';
import { ContactInfoComponent } from '../../components/contact-info/contact-info.component';
import { CallbackFormComponent } from '../../components/callback-form/callback-form.component';
import { SeoService } from '../../services/seo.service';

@Component({
    selector: 'app-contact-page',
    imports: [ContactInfoComponent, CallbackFormComponent],
    templateUrl: './contact-page.component.html'
})
export class ContactPageComponent implements OnInit {
  constructor(private seo: SeoService) {}

  ngOnInit(): void {
    this.seo.setPage({
      title: 'Contact Us — Rent A Drive Bangalore',
      description:
        'Call, WhatsApp, or send a callback request to Rent A Drive — Head Office in Vignanagar ' +
        'and Branch Office in Jayanagar, Bangalore. 24×7 emergency support.',
      path: '/contact'
    });
  }
}
