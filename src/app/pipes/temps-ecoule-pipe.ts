import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tempsEcoule',
  standalone: true
})
export class TempsEcoulePipe implements PipeTransform {
  transform(value: Date | string): string {
    const date = new Date(value);
    const maintenant = new Date();
    const diff = maintenant.getTime() - date.getTime();

    const minutes = Math.floor(diff / 60000);
    const heures = Math.floor(diff / 3600000);
    const jours = Math.floor(diff / 86400000);

    if (jours > 0) return `il y a ${jours} jour(s)`;
    if (heures > 0) return `il y a ${heures} heure(s)`;
    if (minutes > 0) return `il y a ${minutes} minute(s)`;
    return `à l'instant`;
  }
}