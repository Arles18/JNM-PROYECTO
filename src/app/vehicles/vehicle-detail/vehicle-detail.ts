import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, switchMap } from 'rxjs/operators';
import { Vehicle, VehicleService } from '../vehicle.service';

@Component({
  selector: 'app-vehicle-detail',
  imports: [CommonModule],
  templateUrl: './vehicle-detail.html',
  styleUrls: ['./vehicle-detail.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VehicleDetailComponent {
  private route = inject(ActivatedRoute);
  private vehicleService = inject(VehicleService);

  // Get the ID from the route parameters
  private routeId = toSignal(this.route.paramMap.pipe(map(params => params.get('id'))));

  // Find the vehicle based on the ID
  protected vehicle = computed(() => {
    const id = this.routeId();
    if (id) {
      return this.vehicleService.getVehicleById(parseInt(id, 10));
    }
    return undefined;
  });

  protected vehicleNotFound = computed(() => this.routeId() && !this.vehicle());
}
