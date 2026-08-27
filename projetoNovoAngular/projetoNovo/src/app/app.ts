import { Component, signal } from '@angular/core';
import { Saudacao } from './saudacao/saudacao';
import { Botao } from './botao/botao';

@Component({
  selector: 'app-root',
  imports: [Saudacao, Botao],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projetoNovo');
}
