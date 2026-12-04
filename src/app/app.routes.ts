import { Routes } from '@angular/router';
import { PanelVehiculos } from './gestion_de_vehiculos/panel-vehiculos/panel-vehiculos';
import { Asignaciones } from './asignaciones/asignaciones';
export const routes: Routes = [
  {
    path: '',
    component: PanelVehiculos
  },
  
  {
    path: 'asignaciones',
    component: Asignaciones
  },
];