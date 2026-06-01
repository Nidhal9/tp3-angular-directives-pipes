import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TempsEcoulePipe } from '../pipes/temps-ecoule-pipe';

@Component({
  selector: 'app-pipes-demo',
  templateUrl: './pipes-demo.html',
  styleUrls: ['./pipes-demo.css'],
  standalone: true,
  imports: [CommonModule, TempsEcoulePipe]
})
export class PipesDemoComponent {
  today = new Date();
  prix = 1234.56;
  taux = 0.15;
  nom = 'angular';
  dateExemple = new Date('2024-01-15');
}