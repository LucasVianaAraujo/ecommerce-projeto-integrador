import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProdutoService } from '../../services/produto.service';
import { Produto } from '../../model/produto';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-produtos',
  styleUrl: './produtos.css',
  templateUrl: './produtos.html',
})
export class Produtos implements OnInit {
  private service = inject(ProdutoService);
  private cdr = inject(ChangeDetectorRef);

  listaProdutos: Produto[] = [];

  ngOnInit(): void {
    this.service.listar().subscribe({
      next: (produtos) => {
        this.listaProdutos = produtos;
        this.cdr.markForCheck();
      },
      error: (erro) => console.error('Erro ao buscar produtos:', erro)
    });
  }
}
