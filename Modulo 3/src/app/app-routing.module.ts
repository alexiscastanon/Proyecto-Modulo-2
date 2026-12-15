import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';
const routes: Routes = [
  { path: '', loadChildren: () => import('./features/pages/pages.module').then(m => m.PagesModule) },
  { path: '**', redirectTo: '' }
];
@NgModule({ imports: [NativeScriptRouterModule.forRoot(routes)], exports: [NativeScriptRouterModule] })
export class AppRoutingModule {}
