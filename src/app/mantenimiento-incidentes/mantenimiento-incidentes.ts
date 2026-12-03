import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Vehiculo {
  id: number;
  marca: string;
  modelo: string;
  placas: string;
}

interface Registro {
  id: number;
  vehiculoId: number;
  vehiculo: string;
  placas: string;
  tipo: string;
  detalle: string;
  fecha: string;
  costo: number;
  prioridad: string;
  estado: string;
}

@Component({
  imports: [FormsModule],
  selector: 'app-mantenimiento-incidentes',
  styleUrl: './mantenimiento-incidentes.css',
  templateUrl: './mantenimiento-incidentes.html',
})
export class MantenimientoIncidentes implements OnInit {
  // Vehículos de ejemplo
  vehiculos: Vehiculo[] = [
    {
      id: 1,
      marca: 'Nissan',
      modelo: 'Versa',
      placas: 'ABC-123-A',
    },
    {
      id: 2,
      marca: 'Toyota',
      modelo: 'Hilux',
      placas: 'DEF-456-B',
    },
    {
      id: 3,
      marca: 'Ford',
      modelo: 'Ranger',
      placas: 'GHI-789-C',
    },
    {
      id: 4,
      marca: 'Chevrolet',
      modelo: 'Aveo',
      placas: 'JKL-321-D',
    },
    {
      id: 5,
      marca: 'Volkswagen',
      modelo: 'Jetta',
      placas: 'MNO-654-E',
    },
  ];

  // Variables del componente
  seccion = 'Mantenimiento';
  busqueda = '';

  vehiculoSeleccionado: Vehiculo | null = null;

  detalle = '';
  fecha = '';
  costo: number | null = 0;
  prioridad = 'Media';

  enviado = false;
  mensaje = '';

  // Arreglo de registros
  registros: Registro[] = [];

  // Recuperar los datos guardados
  ngOnInit() {
    if (typeof localStorage !== 'undefined') {
      const datos = localStorage.getItem('motogest-registros-mi');

      if (datos) {
        try {
          this.registros = JSON.parse(datos);
        } catch {
          this.registros = [];
        }
      }
    }
  }

  // Cambiar de apartado
  cambiarSeccion(seccion: string) {
    this.seccion = seccion;
    this.busqueda = '';
    this.limpiar();
  }

  // Buscar vehículos
  get vehiculosFiltrados() {
    const texto = this.busqueda.toLowerCase();

    return this.vehiculos.filter(
      (v) =>
        v.marca.toLowerCase().includes(texto) ||
        v.modelo.toLowerCase().includes(texto) ||
        v.placas.toLowerCase().includes(texto),
    );
  }

  // Seleccionar un vehículo de la tabla
  seleccionarVehiculo(vehiculo: Vehiculo) {
    this.limpiar();
    this.vehiculoSeleccionado = vehiculo;
  }

  // Registrar mantenimiento o incidente
  registrar() {
    this.enviado = false;

    if (!this.vehiculoSeleccionado) {
      this.mensaje = 'Selecciona un vehículo.';
      return;
    }

    if (!this.detalle.trim() || !this.fecha) {
      this.mensaje = 'Completa los campos solicitados.';
      return;
    }

    if (this.seccion === 'Mantenimiento') {
      if (this.costo === null || this.costo < 0) {
        this.mensaje = 'Ingresa un costo válido.';
        return;
      }
    }

    this.registros.push({
      id: Date.now(),
      vehiculoId: this.vehiculoSeleccionado.id,

      vehiculo: this.vehiculoSeleccionado.marca + ' ' + this.vehiculoSeleccionado.modelo,

      placas: this.vehiculoSeleccionado.placas,
      tipo: this.seccion,
      detalle: this.detalle,
      fecha: this.fecha,

      costo: this.seccion === 'Mantenimiento' ? Number(this.costo) : 0,

      prioridad: this.prioridad,
      estado: 'Pendiente',
    });

    this.limpiar();

    if (this.guardarDatos()) {
      this.enviado = true;
      this.mensaje = 'Registro guardado correctamente.';
    }
  }

  // Mostrar los registros de cada apartado
  get registrosFiltrados() {
    return this.registros.filter((r) => r.tipo === this.seccion);
  }

  // Contar los mantenimientos
  get totalMantenimientos() {
    return this.registros.filter((r) => r.tipo === 'Mantenimiento').length;
  }

  // Contar los incidentes
  get totalIncidentes() {
    return this.registros.filter((r) => r.tipo === 'Incidente').length;
  }

  // Actualizar el estado de un registro
  cambiarEstado(registro: Registro) {
    if (registro.estado === 'Pendiente') {
      registro.estado = 'En proceso';
    } else if (registro.estado === 'En proceso') {
      registro.estado = 'Completado';
    }

    this.enviado = false;

    if (this.guardarDatos()) {
      this.enviado = true;
      this.mensaje = 'Estado actualizado correctamente.';
    }
  }

  // Guardar los registros en el navegador
  guardarDatos() {
    try {
      localStorage.setItem('motogest-registros-mi', JSON.stringify(this.registros));

      return true;
    } catch {
      this.mensaje = 'El registro está en pantalla, pero no se pudo guardar en el navegador.';
      return false;
    }
  }

  // Limpiar los campos
  limpiar() {
    this.vehiculoSeleccionado = null;
    this.detalle = '';
    this.fecha = '';
    this.costo = 0;
    this.prioridad = 'Media';
    this.enviado = false;
    this.mensaje = '';
  }
}
