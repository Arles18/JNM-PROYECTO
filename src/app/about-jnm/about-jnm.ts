import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-jnm',
  imports: [RouterLink], // Importar RouterLink es necesario
  templateUrl: './about-jnm.html',
  styleUrls: ['./about-jnm.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class AboutJnmComponent {}
