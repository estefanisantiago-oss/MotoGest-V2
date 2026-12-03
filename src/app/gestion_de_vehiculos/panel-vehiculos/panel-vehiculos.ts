import { Component, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Vehiculo {
  id: number;
  placa: string;
  modelo: string;
  color: string;
  anio: number | null;
  estado: string;
}

@Component({
  selector: 'app-panel-vehiculos',
  imports: [FormsModule],
  styleUrl: './panel-vehiculos.css',
  templateUrl: './panel-vehiculos.html',
  encapsulation: ViewEncapsulation.None,
})
export class PanelVehiculos {
  titulo = 'Gestión de Vehículos';

  vehiculos: Vehiculo[] = [];

  textoBusqueda = '';
  filtro = '';
  mostrarForm = false;
  editandoId: number | null = null;
  error = '';
  nuevo: Vehiculo = this.vacio();

  get totalVehiculos() {
    return this.vehiculos.length;
  }
  get totalActivos() {
    return this.vehiculos.filter(v => v.estado === 'Activo').length;
  }
  get totalInactivos() {
    return this.vehiculos.filter(v => v.estado === 'Inactivo').length;
  }

  get vehiculosFiltrados() {
    const t = this.filtro.toLowerCase().trim();
    return this.vehiculos.filter(
      v => v.placa.toLowerCase().includes(t) || v.modelo.toLowerCase().includes(t)
    );
  }

  vacio(): Vehiculo {
    return { id: 0, placa: '', modelo: '', color: '', anio: null, estado: 'Activo' };
  }

  buscar() {
    this.filtro = this.textoBusqueda;
  }

  cambiarForm() {
    this.mostrarForm = !this.mostrarForm;
    if (!this.mostrarForm) this.cancelar();
  }

  guardar() {
    const placa = this.nuevo.placa.trim();
    if (!placa || !this.nuevo.modelo.trim() || !this.nuevo.color.trim() || !this.nuevo.anio) {
      this.error = 'Completa todos los campos.';
      return;
    }
    const repetida = this.vehiculos.some(v => v.placa === placa && v.id !== this.editandoId);
    if (repetida) {
      this.error = 'Ya existe un vehículo con esa placa.';
      return;
    }

    if (this.editandoId !== null) {
      this.vehiculos = this.vehiculos.map(v =>
        v.id === this.editandoId ? { ...this.nuevo, placa, id: v.id } : v
      );
    } else {
      const id = Math.max(0, ...this.vehiculos.map(v => v.id)) + 1;
      this.vehiculos = [...this.vehiculos, { ...this.nuevo, placa, id }];
    }
    this.cancelar();
    this.mostrarForm = false;
  }

  editar(v: Vehiculo) {
    this.nuevo = { ...v };
    this.editandoId = v.id;
    this.error = '';
    this.mostrarForm = true;
  }

  eliminar(id: number) {
    this.vehiculos = this.vehiculos.filter(v => v.id !== id);
  }

  cancelar() {
    this.nuevo = this.vacio();
    this.editandoId = null;
    this.error = '';
  }
}