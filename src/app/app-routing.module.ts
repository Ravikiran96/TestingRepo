import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { DeactivateGuard } from './deactivate.guard';
import { UserComponent } from './user/user.component';
import { UsernameComponent } from './username/username.component';

const routes: Routes = [
  {
    path: 'user',
    component: UserComponent,
    canDeactivate: [DeactivateGuard],
  },
  {
    path: 'username',
    component: UsernameComponent,
    canDeactivate: [DeactivateGuard],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
