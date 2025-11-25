import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComponenteAula31 } from '../componente/componente-aula3-1/componente-aula3-1';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ComponenteAula31],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('aula3');
  titulo: string = 'Titulo do Kevin';
  conteudo: string = 'conteudo do Kevin';
}
