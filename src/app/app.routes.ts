import { Routes } from '@angular/router';
import { PanelVehiculos } from './gestion_de_vehiculos/panel-vehiculos/panel-vehiculos';
import { Perfil } from './perfil/perfil';
export const routes: Routes = [
  {
    path: '',
    component: PanelVehiculos
  },
  
  {
    path: 'perfil',
    component: Perfil
  }
];