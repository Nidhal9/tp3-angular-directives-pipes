import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.html',
  styleUrls: ['./inscription.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class InscriptionComponent {
  user = {
    nom: '',
    email: '',
    age: 0,
    pays: 'tunisie'
  };

  get estValide(): boolean {
    return this.user.nom.trim().length > 0 &&
           this.user.email.includes('@') &&
           this.user.age >= 18;
  }

  soumettre(): void {
    if (this.estValide) {
      alert('Inscription réussie !\n' + JSON.stringify(this.user, null, 2));
    } else {
      alert('Formulaire invalide !');
    }
  }
}