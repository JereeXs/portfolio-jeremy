import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  // Proyecto que se muestra en la tarjeta derecha.
  op = 'convergencia';
}
