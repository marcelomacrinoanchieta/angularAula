import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-botao',
  standalone: true,
  imports: [],
  templateUrl: './botao.html',
  styleUrl: './botao.css',
})
export class Botao {
  @Input() texto: string = 'Clique aqui';
  @Input() cor: string = '#1976d2';
  @Input() fonte: string = 'Arial, sans-serif';
}
