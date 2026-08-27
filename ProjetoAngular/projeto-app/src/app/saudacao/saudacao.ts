import { Component } from '@angular/core';

@Component({
  selector: 'app-saudacao',
  imports: [],
  templateUrl: './saudacao.html',
  styleUrl: './saudacao.css',
})
export class Saudacao {
  nome: string = 'João';
  idade: number = 20;
  email: string = 'joao@gmail.com';
  telefone: string = '1234567890';
  endereco: string = 'Rua das Flores, 123';
  cidade: string = 'São Paulo';
  estado: string = 'SP';
  pais: string = 'Brasil';
  cep: string = '1234567890';
}
