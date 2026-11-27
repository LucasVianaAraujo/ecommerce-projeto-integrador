import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProdutoService } from '../../services/produto.service';
import { CarrinhoService } from '../../services/carrinho.service';
import { Produto } from '../../model/produto';

@Component({
  imports: [CurrencyPipe, FormsModule],
  selector: 'app-exibir-produto',
  styleUrl: './exibir-produto.css',
  templateUrl: './exibir-produto.html',
})
export class ExibirProduto implements OnInit {
  private service = inject(ProdutoService);
  private carrinho = inject(CarrinhoService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  produto: Produto = {} as Produto;
  mensagem: string = '';
  cep: string = '';
  mensagemFrete: string = '';
  produtoId: string | null = this.route.snapshot.paramMap.get('id');

  ngOnInit(): void {
    if (this.produtoId) {
      this.service.buscarPorId(this.produtoId).subscribe({
        next: (produto) => {
          this.produto = produto;
          this.cdr.markForCheck();
        },
        error: () => alert('Produto não encontrado.')
      });
    }
  }

  adicionarAoCarrinho(): void {
    this.carrinho.adicionar(this.produto);
    this.mensagem = 'Produto adicionado ao carrinho!';
  }

  comprar(): void {
    this.carrinho.adicionar(this.produto);
    this.router.navigate(['/carrinho']);
  }

  calcularFrete(): void {
    if (this.cep.length > 1) {
      this.mensagemFrete = 'Frete: R$ 19,90';
    } else {
      this.mensagemFrete = 'Digite o CEP.';
    }
  }
}
