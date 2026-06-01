import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Tache {
  titre: string;
  statut: string;
  priorite: string;
}

@Component({
  selector: 'app-taches',
  templateUrl: './taches.html',
  styleUrls: ['./taches.css'],
  standalone: true,
  imports: [CommonModule]
})
export class TachesComponent {
  taches: Tache[] = [
    { titre: 'Rapport', statut: 'termine', priorite: 'haute' },
    { titre: 'Email', statut: 'en-cours', priorite: 'moyenne' },
    { titre: 'Réunion', statut: 'a-faire', priorite: 'basse' }
  ];

  changerStatut(tache: Tache): void {
    const statuts = ['a-faire', 'en-cours', 'termine'];
    const index = statuts.indexOf(tache.statut);
    tache.statut = statuts[(index + 1) % 3];
  }

  getBordureStyle(priorite: string): any {
    const styles: any = {
      haute: { 'border-left': '5px solid #f44336' },
      moyenne: { 'border-left': '5px solid #FF9800' },
      basse: { 'border-left': '5px solid #4CAF50' }
    };
    return styles[priorite] || {};
  }
}