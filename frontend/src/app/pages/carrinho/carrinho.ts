import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { CarrinhoService } from '../../services/carrinho.service';

const FRETE_GRATIS_A_PARTIR_DE = 200;
const VALOR_FRETE = 19.9;
const CUPONS: Record<string, number> = { BEMVINDO10: 0.1, PROMO20: 0.2 };

@Component({
  selector: 'app-carrinho-compra',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './carrinho.html',
  styleUrl: './carrinho.css',
})
export class Carrinho {
  private service = inject(CarrinhoService);

  cupomAplicado: string | null = null;
  erroCupom: string = '';

  get itens() {
    return this.service.itens;
  }

  get totalItens(): number {
    return this.service.totalItens();
  }

  get subtotal(): number {
    return this.itens.reduce((total, i) => total + i.preco * i.quantidade, 0);
  }

  get desconto(): number {
    return this.cupomAplicado ? this.subtotal * CUPONS[this.cupomAplicado] : 0;
  }

  get frete(): number {
    if (this.itens.length === 0) return 0;
    return this.subtotal - this.desconto >= FRETE_GRATIS_A_PARTIR_DE ? 0 : VALOR_FRETE;
  }

  get total(): number {
    return this.subtotal - this.desconto + this.frete;
  }

  get faltaParaFreteGratis(): number {
    return Math.max(0, FRETE_GRATIS_A_PARTIR_DE - (this.subtotal - this.desconto));
  }

  get progressoFrete(): number {
    return Math.min(100, ((this.subtotal - this.desconto) / FRETE_GRATIS_A_PARTIR_DE) * 100);
  }

  alterarQuantidade(id: number | undefined, delta: number): void {
    this.service.alterarQuantidade(id, delta);
  }

  removerItem(id: number | undefined): void {
    this.service.remover(id);
  }

  limpar(): void {
    this.service.limpar();
    this.cupomAplicado = null;
  }

  aplicarCupom(codigo: string, input: HTMLInputElement): void {
    const chave = codigo.trim().toUpperCase();
    if (!chave) {
      this.erroCupom = 'Digite um código de cupom.';
      return;
    }
    if (chave in CUPONS) {
      this.cupomAplicado = chave;
      this.erroCupom = '';
      input.value = '';
    } else {
      this.erroCupom = 'Cupom inválido.';
    }
  }

  removerCupom(): void {
    this.cupomAplicado = null;
  }

  finalizarCompra(): void {
    console.log('Finalizar compra', this.itens, this.total);
  }
}
