import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptModule, registerElement } from '@nativescript/angular';
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh';
import { NativeScriptUISideDrawerModule } from 'nativescript-ui-sidedrawer/angular';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

registerElement('PullToRefresh', () => PullToRefresh);

@NgModule({
  declarations: [AppComponent],
  imports: [NativeScriptModule, NativeScriptUISideDrawerModule, AppRoutingModule],
  bootstrap: [AppComponent],
  schemas: [NO_ERRORS_SCHEMA]
})
export class AppModule {}