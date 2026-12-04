import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.html',
  styleUrl: './customer.scss',
})
export class CustomerPage {
  protected readonly loggedIn = signal(false);

  protected login(event: Event): void {
    event.preventDefault();
    this.loggedIn.set(true);
  }

  protected logout(): void {
    this.loggedIn.set(false);
  }
}