import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { VehicleService } from '../../vehicles/vehicle.service';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  private vehicleService = inject(VehicleService);
  private router = inject(Router);

  protected vehicles = this.vehicleService.getVehicles();
  protected selectedVehicleId = signal<string | null>(null);

  constructor() {
    // Set initial value for the select
    const firstVehicle = this.vehicles()[0];
    if (firstVehicle) {
      this.selectedVehicleId.set(firstVehicle.id.toString());
    }
  }

  onVehicleSelect(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.selectedVehicleId.set(selectElement.value);
  }

  navigateToVehicle(): void {
    const id = this.selectedVehicleId();
    if (id) {
      // CORRECTED: Changed '/vehicles' to '/vehicle'
      this.router.navigate(['/vehicle', id]);
    }
  }
}
