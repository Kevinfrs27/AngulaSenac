import { Component } from '@angular/core';
import { NgIf, NgFor,CurrencyPipe,UpperCasePipe,NgClass,DatePipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';


@Component({
  selector: 'app-componente-aula3-1',
  standalone: true,
  imports: [NgIf, NgFor, MatListModule,CurrencyPipe,UpperCasePipe,NgClass,DatePipe],
  templateUrl: './componente-aula3-1.html',
  styleUrls: ['./componente-aula3-1.scss'],
})
export class ComponenteAula31 {
  exibirconteudo = true;

produtos = [
  { 
    id: 1, 
    nome: 'PizZa de PãO', 
    preco: 49.9, 
    quantidade: 100,
    validade: '2025-12-10'
  }, 
  { 
    id: 2, 
    nome: 'MolHo dE TomatE', 
    preco: 129.9, 
    quantidade: 50,
    validade: '2025-11-30'
  },
  { 
    id: 3, 
    nome: 'Pizza de GenGibreE', 
    preco: 899.0, 
    quantidade: 0,
    validade: '2025-11-02'
  },
    { 
    id: 4, 
    nome: 'Pizza de VINAGRE', 
    preco: 99.0, 
    quantidade: 3,
    validade: '2025-11-02'
  }
];

}
