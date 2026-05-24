import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-profile-page',
  imports: [],
  templateUrl: './profile-page.html',
  styleUrls: ['./profile-page.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePageComponent {}
