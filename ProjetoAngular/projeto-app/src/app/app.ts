import { Component, signal } from '@angular/core';
import { Saudacao } from './saudacao/saudacao';
import { Botao } from './botao/botao';
import { Card } from './card/card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Saudacao, Botao, Card],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projeto-app');
  produtos = [
    { id: 1, nome: 'Notebook', desc: 'Intel i5, 8GB', valor: 'R$ 3.500' },
    { id: 2, nome: 'Mouse', desc: 'Sem fio', valor: 'R$ 89' },
    { id: 3, nome: 'Teclado', desc: 'Mecânico', valor: 'R$ 250' }
  ];
}
