import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Produit {
  nom: string;
  prix: number;
  disponible: boolean;
}

@Component({
  selector: 'app-produits',
  templateUrl: './produits.html',
  styleUrls: ['./produits.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ProduitsComponent {
  produits: Produit[] = [
    { nom: 'Laptop', prix: 1200, disponible: true },
    { nom: 'Souris', prix: 25, disponible: false },
    { nom: 'Clavier', prix: 75, disponible: true },
    { nom: 'Écran', prix: 300, disponible: true }
  ];

  afficherTous = true;  // ← cette propriété existe bien

  get produitsAffiches(): Produit[] {
    return this.afficherTous
      ? this.produits
      : this.produits.filter(p => p.disponible);
  }
}