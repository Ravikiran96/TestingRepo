import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-username',
  templateUrl: './username.component.html',
  styleUrls: ['./username.component.css'],
})
export class UsernameComponent implements OnInit {
  inputChanged = false;
  constructor(private route: Router) {}

  ngOnInit(): void {}

  inputChange() {
    this.inputChanged = true;
  }

  canLeave(): boolean {
    if (this.inputChanged) {
      return confirm('Input has been Changes!');
    }
    return true;
  }

  navigate() {
    this.route.navigate(['user']);
  }
}
