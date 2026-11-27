import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CarrinhoService } from '../../services/carrinho.service';

@Component({
  selector: 'app-carrinho-compra',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './carrinho.html',
  styleUrl: './carrinho.css',
})
export class Carrinho {
  service = inject(CarrinhoService);

  total() {
    let total = 0;
    for (const item of this.service.itens) {
      total += item.preco * item.quantidade;
    }
    return total;
  }

  finalizarCompra() {
    alert('Compra finalizada com sucesso!');
    this.service.limpar();
  }
}
