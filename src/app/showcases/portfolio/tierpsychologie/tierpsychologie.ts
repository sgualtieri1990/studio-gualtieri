import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tierpsychologie',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tierpsychologie.html',
  styleUrl: './tierpsychologie.scss',
})
export class Tierpsychologie {
  protected animal = '';
  protected consultation = false;
  protected submitted = false;
  protected readonly today = this.localDate();

  protected submit(): void {
    this.submitted = true;
  }

  private localDate(): string {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
}