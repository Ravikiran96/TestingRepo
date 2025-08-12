import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EditorModule } from '@tinymce/tinymce-angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserComponent } from './user/user.component';
import { UsernameComponent } from './username/username.component';
import { DeactivateGuard } from './deactivate.guard';

@NgModule({
  declarations: [AppComponent, UserComponent, UsernameComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    EditorModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  providers: [DeactivateGuard],
  bootstrap: [AppComponent],
})
export class AppModule {}
