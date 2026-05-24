import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../home/hero/hero';
import { AuthSectionComponent } from '../home/auth-section/auth-section';

@Component({
  selector: 'app-home-page',
  imports: [CommonModule, HeroComponent, AuthSectionComponent],
  templateUrl: './home-page.html',
  styleUrls: ['./home-page.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {}
