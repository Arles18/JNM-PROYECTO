import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';

@Component({
  selector: 'app-auth-section',
  imports: [CommonModule, LoginComponent, RegisterComponent],
  templateUrl: './auth-section.html',
  styleUrls: ['./auth-section.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AuthSectionComponent {}
