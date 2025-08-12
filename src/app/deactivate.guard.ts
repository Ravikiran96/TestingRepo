import { Injectable } from '@angular/core';
import { CanActivate, CanDeactivate } from '@angular/router';
import { Observable } from 'rxjs';

export interface canDeactivateComponent {
  canLeave: () => boolean;
}

@Injectable({
  providedIn: 'root',
})
export class DeactivateGuard implements CanDeactivate<canDeactivateComponent> {
  canDeactivate(component: canDeactivateComponent) {
    if (component.canLeave) {
      return component.canLeave();
    }
    return true;
  }
}
