import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProduitsComponent } from './produits/produits';
import { TachesComponent } from './taches/taches';
import { InscriptionComponent } from './inscription/inscription';
import { PipesDemoComponent } from './pipes-demo/pipes-demo';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [CommonModule, ProduitsComponent, TachesComponent, InscriptionComponent, PipesDemoComponent]
})
export class AppComponent {}