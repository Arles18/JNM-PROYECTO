import { Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page';
import { RegisterPage } from './register-page/register-page';
import { ProfilePageComponent } from './profile-page/profile-page';
import AboutJnmComponent from './about-jnm/about-jnm';
import VehicleSelectionComponent from './vehicle-selection/vehicle-selection';
import { ClientsPageComponent } from './clients-page/clients-page';
import { TestimonialsComponent } from './testimonials/testimonials';
import { JnmShopComponent } from './jnm-shop/jnm-shop';
import { ContactPageComponent } from './contact-page/contact-page';
import { VehicleDetailComponent } from './vehicles/vehicle-detail/vehicle-detail'; // CORREGIDO (de vuelta al original)

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'register', component: RegisterPage },
  { path: 'profile', component: ProfilePageComponent },
  { path: 'about-jnm', component: AboutJnmComponent },
  { path: 'vehicle-selection', component: VehicleSelectionComponent },
  { path: 'clients', component: ClientsPageComponent },
  { path: 'clients/testimonials', component: TestimonialsComponent },
  { path: 'clients/jnm-shop', component: JnmShopComponent },
  { path: 'contact', component: ContactPageComponent },
  { path: 'vehicle/:id', component: VehicleDetailComponent }
];
