import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // Import RouterModule

@Component({
  selector: 'app-about-jnm',
  templateUrl: './about-jnm.html',
  styleUrls: ['./about-jnm.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterModule // Add RouterModule to imports
  ]
})
export class AboutJnmComponent {}
