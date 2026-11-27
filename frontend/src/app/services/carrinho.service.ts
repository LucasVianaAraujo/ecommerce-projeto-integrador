import { Injectable } from '@angular/core';
import { Produto } from '../model/produto';

export interface ItemCarrinho {
  id: number | undefined;
  nome: string;
  variacao?: string;
  preco: number;
  quantidade: number;
  cor: string;
}

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {

  itens: ItemCarrinho[] = [];

  adicionar(produto: Produto): void {
    const existente = this.itens.find(i => i.id === produto.id);
    if (existente) {
      existente.quantidade++;
    } else {
      this.itens.push({
        id: produto.id,
        nome: produto.nome,
        variacao: produto.marca,
        preco: produto.preco,
        quantidade: 1,
        cor: '#2f3e46'
      });
    }
  }

  alterarQuantidade(id: number | undefined, delta: number): void {
    const item = this.itens.find(i => i.id === id);
    if (item) {
      item.quantidade = Math.max(1, Math.min(99, item.quantidade + delta));
    }
  }

  remover(id: number | undefined): void {
    this.itens = this.itens.filter(i => i.id !== id);
  }

  limpar(): void {
    this.itens = [];
  }

  totalItens(): number {
    return this.itens.reduce((total, i) => total + i.quantidade, 0);
  }

}
