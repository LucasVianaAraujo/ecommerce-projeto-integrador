import { Injectable } from '@angular/core';
import { Produto } from '../model/produto';

export interface ItemCarrinho {
  id?: string;
  nome: string;
  marca: string;
  imagem: string;
  preco: number;
  quantidade: number;
}

@Injectable({ providedIn: 'root' })
export class CarrinhoService {
  itens: ItemCarrinho[] = [];

  adicionar(produto: Produto) {
    const existente = this.itens.find(item => item.id === produto.id);
    if (existente) {
      existente.quantidade++;
    } else {
      this.itens.push({
        id: produto.id,
        nome: produto.nome,
        marca: produto.marca,
        imagem: produto.imagem,
        preco: produto.preco,
        quantidade: 1
      });
    }
  }

  remover(id?: string) {
    this.itens = this.itens.filter(item => item.id !== id);
  }

  limpar() {
    this.itens = [];
  }
}
