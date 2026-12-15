import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';
import { InicioComponent } from './inicio.component';
import { BusquedaComponent } from './busqueda.component';
import { FavoritosComponent } from './favoritos.component';
import { SettingsComponent } from './settings.component';
const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: InicioComponent },
  { path: 'recetas', component: BusquedaComponent },
  { path: 'favoritos', component: FavoritosComponent },
  { path: 'settings', component: SettingsComponent }
];
@NgModule({ imports: [NativeScriptRouterModule.forChild(routes)], exports: [NativeScriptRouterModule] })
export class PagesRoutingModule {}
