import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-contact-page',
  templateUrl: './contact-page.html',
  styleUrls: ['./contact-page.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPageComponent {}
