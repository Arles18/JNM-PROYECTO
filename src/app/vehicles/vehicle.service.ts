import { Injectable, signal } from '@angular/core';

export interface Vehicle {
  id: number;
  name: string;
  category: 'Moto' | 'Carro';
  imageName: string;
  imagePath: string;
}

@Injectable({
  providedIn: 'root',
})
export class VehicleService {
  private vehicles = signal<Vehicle[]>([
    { id: 1, name: 'Aerion 900', category: 'Moto', imageName: 'Aerion 900.png', imagePath: 'assets/Aerion 900.png' },
    { id: 2, name: 'Vector-X', category: 'Moto', imageName: 'Vector-X.png', imagePath: 'assets/Vector-X.png' },
    { id: 3, name: 'Sylphide', category: 'Moto', imageName: 'Sylphide.png', imagePath: 'assets/Sylphide.png' },
    { id: 4, name: 'Solstice E-V', category: 'Carro', imageName: 'Solstice E-V.png', imagePath: 'assets/Solstice E-V.png' },
    { id: 5, name: 'Ignis GT', category: 'Carro', imageName: 'Ignis GT.png', imagePath: 'assets/Ignis GT.png' },
    { id: 6, name: 'Taranis-X', category: 'Carro', imageName: 'Taranis-X.png', imagePath: 'assets/Taranis-X.png' },
  ]);

  getVehicles() {
    return this.vehicles.asReadonly();
  }

  getVehicleById(id: number) {
    return this.vehicles().find((v) => v.id === id);
  }
}
