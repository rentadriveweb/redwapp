import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-clients',
    imports: [CommonModule],
    templateUrl: './clients.component.html'
})
export class ClientsComponent {
  // Order matches the two-column reference layout: this array fills column one
  // top-to-bottom, then column two, via CSS multi-column layout.
  clients: string[] = [
    'Metso Outotec India Pvt Ltd', 'Aptiv Automotive', 'Resil Chemicals', 'Borg Warner',
    'Herman Miller (India) Pvt Ltd', 'Exotic Fruits India Ltd', 'Wacker Metroarc Chemical', 'Phinia Delphi India Pvt Ltd',
    'Rupa & Co. Ltd', 'Lifestyle', 'SPAR Hypermart', 'Oriental Insurance Co. Ltd',
    'Kotak Mahindra Bank', 'Karnataka Bank', 'Edelweiss Broking Limited', 'HSBC',
    'APM Technologies', 'TTK Services Pvt. Ltd', 'Omega Healthcare', 'Jones Lang Lasalle Property Consultants (India)',
    'Denali Management Services', 'Cadence India Pvt. Ltd', 'E-Mudra Ltd', 'Country Club Hospitality',
    'Monarch Ergonomics Pvt. Ltd', 'ID Smart Card Creations Pvt. Ltd', 'Atimi Software', 'Rainmarker India Pvt. Ltd',
    'Starragh India Pvt. Ltd', 'Outsourced Client Solutions', 'AFM', 'Torishima Pumps Pvt. Ltd',
    'Fire Eye Security Pvt. Ltd'
  ];
}
