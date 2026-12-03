import { Routes } from '@angular/router';
import { PanelVehiculos } from './gestion_de_vehiculos/panel-vehiculos/panel-vehiculos';
import { MantenimientoIncidentes } from './mantenimiento-incidentes/mantenimiento-incidentes';

export const routes: Routes = [
  {
    path: '',
    component: PanelVehiculos,
  },
  {
    path: 'mantenimiento-incidentes',
    component: MantenimientoIncidentes,
  },
];
