import { Component } from '@angular/core';

@Component({
  selector: 'app-saudacao',
  standalone: true,
  imports: [],
  templateUrl: './saudacao.html',
  styleUrl: './saudacao.css',
})
export class Saudacao {
  nome: string = 'Mundo';

  mudarNome() {
    this.nome = 'Angular';
  }
}

