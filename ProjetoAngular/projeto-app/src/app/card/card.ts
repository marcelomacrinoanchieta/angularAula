import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() titulo: string = 'Card';
  @Input() descricao: string = 'Descrição do card';
  @Input() imagem: string = 'https://via.placeholder.com/150';
  @Input() preco: string = 'R$ 0';
}
