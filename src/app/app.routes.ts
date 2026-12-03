import { Routes } from '@angular/router';
import { PanelVehiculos } from './gestion_de_vehiculos/panel-vehiculos/panel-vehiculos';
import { GestionConductores } from './gestion-conductores/gestion-conductores';

export const routes: Routes = [

  { path: '', component: PanelVehiculos},
  { path: 'gestion-conductores', component: GestionConductores },
    { path: '**', redirectTo: '' }
];