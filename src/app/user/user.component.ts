import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DeactivateGuard } from '../deactivate.guard';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css'],
})
export class UserComponent implements OnInit {
  inputChanged = false;
  constructor(private route: Router) {}

  ngOnInit(): void {}

  inputChange() {
    this.inputChanged = true;
  }

  canLeave(): boolean {
    if (this.inputChanged) {
      return confirm('Input has been Changed!');
    }
    return true;
  }

  navigate() {
    this.route.navigate(['username']);
  }
}
