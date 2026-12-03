import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Vehiculo {
  id: number;
  placa: string;
  modelo: string;
}

interface Conductor {
  id: number;
  nombre: string;
}

interface Asignacion {
  id: number;
  vehiculoId: number;
  conductorId: number;
  vehiculo: string;
  conductor: string;
  fecha: string;
  estado: string;
}

@Component({
  selector: 'app-asignaciones',
  imports: [FormsModule],
  templateUrl: './asignaciones.html',
  styleUrl: './asignaciones.css'
})
export class Asignaciones {

  titulo = 'Asignación de Vehículos';

  mostrarForm = false;
  editandoId: number | null = null;
  error = '';
  busqueda = '';

  vehiculos: Vehiculo[] = [
    { id: 1, placa: 'ABC-123', modelo: 'Moto #001' },
    { id: 2, placa: 'DEF-456', modelo: 'Moto #002' },
    { id: 3, placa: 'GHI-789', modelo: 'Moto #003' }
  ];

  conductores: Conductor[] = [
    { id: 1, nombre: 'Conductor 1' },
    { id: 2, nombre: 'Conductor 2' },
    { id: 3, nombre: 'Conductor 3' }
  ];

  asignaciones: Asignacion[] = [];

  nuevaAsignacion = this.vacio();

  get totalAsignaciones() {
    return this.asignaciones.length;
  }

  get totalActivas() {
    return this.asignaciones.filter(a => a.estado === 'Activa').length;
  }

  get totalFinalizadas() {
    return this.asignaciones.filter(a => a.estado === 'Finalizada').length;
  }

  get asignacionesFiltradas() {
    const texto = this.busqueda.toLowerCase().trim();

    return this.asignaciones.filter(a =>
      a.vehiculo.toLowerCase().includes(texto) ||
      a.conductor.toLowerCase().includes(texto)
    );
  }

  vacio() {
    return {
      vehiculoId: null as number | null,
      conductorId: null as number | null,
      fecha: new Date().toISOString().split('T')[0]
    };
  }

  cambiarFormulario() {
    this.mostrarForm = !this.mostrarForm;

    if (!this.mostrarForm) {
      this.cancelar();
    }
  }

  guardar() {
    this.error = '';

    if (
      this.nuevaAsignacion.vehiculoId === null ||
      this.nuevaAsignacion.conductorId === null ||
      !this.nuevaAsignacion.fecha
    ) {
      this.error = 'Completa todos los campos.';
      return;
    }

    const vehiculo = this.vehiculos.find(
      v => v.id === this.nuevaAsignacion.vehiculoId
    );

    const conductor = this.conductores.find(
      c => c.id === this.nuevaAsignacion.conductorId
    );

    if (!vehiculo || !conductor) {
      this.error = 'Selecciona un vehículo y un conductor válidos.';
      return;
    }

    const vehiculoOcupado = this.asignaciones.some(a =>
      a.vehiculoId === vehiculo.id &&
      a.estado === 'Activa' &&
      a.id !== this.editandoId
    );

    if (vehiculoOcupado) {
      this.error = 'Este vehículo ya tiene una asignación activa.';
      return;
    }

    const conductorOcupado = this.asignaciones.some(a =>
      a.conductorId === conductor.id &&
      a.estado === 'Activa' &&
      a.id !== this.editandoId
    );

    if (conductorOcupado) {
      this.error = 'Este conductor ya tiene un vehículo asignado.';
      return;
    }

    if (this.editandoId !== null) {
      this.asignaciones = this.asignaciones.map(a =>
        a.id === this.editandoId
          ? {
              ...a,
              vehiculoId: vehiculo.id,
              conductorId: conductor.id,
              vehiculo: vehiculo.modelo,
              conductor: conductor.nombre,
              fecha: this.nuevaAsignacion.fecha
            }
          : a
      );
    } else {
      const id = Math.max(0, ...this.asignaciones.map(a => a.id)) + 1;

      this.asignaciones = [
        ...this.asignaciones,
        {
          id,
          vehiculoId: vehiculo.id,
          conductorId: conductor.id,
          vehiculo: vehiculo.modelo,
          conductor: conductor.nombre,
          fecha: this.nuevaAsignacion.fecha,
          estado: 'Activa'
        }
      ];
    }

    this.cancelar();
    this.mostrarForm = false;
  }

  finalizar(id: number) {
    this.asignaciones = this.asignaciones.map(a =>
      a.id === id ? { ...a, estado: 'Finalizada' } : a
    );
  }

  cancelar() {
    this.nuevaAsignacion = this.vacio();
    this.editandoId = null;
    this.error = '';
  }
}
