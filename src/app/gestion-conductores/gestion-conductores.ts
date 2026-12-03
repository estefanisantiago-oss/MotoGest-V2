import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-gestion-conductores',
  styleUrl: './gestion-conductores.css',
  templateUrl: './gestion-conductores.html',
})
export class GestionConductores {
  titulo = 'GESTIÓN DE CONDUCTORES';

  Mostrar = false;
  mostrarFormulario = false;

  busqueda = '';
  filtroEstado = 'Todos';

  // Lista de conductores
  conductores: Conductor[] = [];

  siguienteId = 1;

  // Datos del nuevo conductor
  nuevoConductor: Conductor = {
    id: 0,

    nombres: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    fechaNacimiento: '',
    curp: '',
    sexo: '',

    telefono: '',
    correo: '',
    calle: '',
    colonia: '',
    codigoPostal: '',
    municipio: '',

    numeroLicencia: '',
    tipoLicencia: '',
    fechaExpedicion: '',
    fechaVencimiento: '',
    estado: 'Activo'
  };

  // Estadísticas
  get totalConductores() {
    return this.conductores.length;
  }

  get conductoresActivos() {
    return this.conductores.filter(c => c.estado === 'Activo').length;
  }

  get conductoresInactivos() {
    return this.conductores.filter(c => c.estado === 'Inactivo').length;
  }

  get licenciasPorVencer() {
    let cantidad = 0;
    const hoy = new Date();

    for (let conductor of this.conductores) {
      if (conductor.fechaVencimiento) {
        const fecha = new Date(conductor.fechaVencimiento + 'T00:00:00');
        const dias = (fecha.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24);

        if (dias >= 0 && dias <= 30) {
          cantidad++;
        }
      }
    }

    return cantidad;
  }

  // Abrir formulario
  abrirFormulario() {
    this.mostrarFormulario = true;
  }

  // Cerrar formulario
  cerrarFormulario() {
    this.mostrarFormulario = false;
  }

  // Guardar conductor
  registrarConductor() {
    this.nuevoConductor.id = this.siguienteId++;

    this.conductores.push({...this.nuevoConductor});

    this.limpiarFormulario();
    this.cerrarFormulario();
  }

  // Limpiar formulario
  limpiarFormulario() {
    this.nuevoConductor = {
      id: 0,

      nombres: '',
      apellidoPaterno: '',
      apellidoMaterno: '',
      fechaNacimiento: '',
      curp: '',
      sexo: '',

      telefono: '',
      correo: '',
      calle: '',
      colonia: '',
      codigoPostal: '',
      municipio: '',

      numeroLicencia: '',
      tipoLicencia: '',
      fechaExpedicion: '',
      fechaVencimiento: '',
      estado: 'Activo'
    };
  }

  // Buscar y filtrar conductores
  get conductoresFiltrados() {
    return this.conductores.filter(c => {

      const nombreCompleto =
        c.nombres + ' ' + c.apellidoPaterno + ' ' + c.apellidoMaterno;

      const coincideNombre = nombreCompleto
        .toLowerCase()
        .includes(this.busqueda.toLowerCase());

      const coincideEstado =
        this.filtroEstado === 'Todos' || c.estado === this.filtroEstado;

      return coincideNombre && coincideEstado;
    });
  }

}


// Estructura de los datos de cada conductor
interface Conductor {
  id: number;

  // Datos personales
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  fechaNacimiento: string;
  curp: string;
  sexo: string;

  // Datos de contacto
  telefono: string;
  correo: string;
  calle: string;
  colonia: string;
  codigoPostal: string;
  municipio: string;

  // Información del conductor
  numeroLicencia: string;
  tipoLicencia: string;
  fechaExpedicion: string;
  fechaVencimiento: string;
  estado: string;
}
