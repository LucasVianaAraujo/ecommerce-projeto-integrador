import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProdutoService } from '../../services/produto.service';
import { Produto } from '../../model/produto';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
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
