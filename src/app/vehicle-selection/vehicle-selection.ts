import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { VehicleService } from '../vehicles/vehicle.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vehicle-selection',
  imports: [RouterLink, CommonModule],
  templateUrl: './vehicle-selection.html',
  styleUrls: ['./vehicle-selection.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class VehicleSelectionComponent {
  private vehicleService = inject(VehicleService);

  // Señales para los IDs de los vehículos seleccionados
  public selectedCarId = signal<string | undefined>(undefined);
  public selectedMotoId = signal<string | undefined>(undefined);

  // Listas de vehículos por categoría
  private vehicles = this.vehicleService.getVehicles();
  public cars = computed(() => this.vehicles().filter(v => v.category === 'Carro'));
  public motorcycles = computed(() => this.vehicles().filter(v => v.category === 'Moto'));

  // Manejadores de eventos para cada selector
  onCarSelect(event: Event): void {
    const selectedId = (event.target as HTMLSelectElement).value;
    this.selectedCarId.set(selectedId);
  }

  onMotoSelect(event: Event): void {
    const selectedId = (event.target as HTMLSelectElement).value;
    this.selectedMotoId.set(selectedId);
  }
}
