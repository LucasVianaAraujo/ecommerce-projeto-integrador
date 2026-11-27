import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { UsuarioService } from '../../services/usuario';

@Component({
  selector: 'app-pefil-user',
  standalone: true,
  imports: [MatIconModule, RouterLink],
  templateUrl: './pefil-user.html',
  styleUrl: './pefil-user.css'
})
export class PefilUser implements OnInit {
  usuario: any = null;
  isAdmin = false;

  constructor(
    private usuarioService: UsuarioService,
    private router: Router
  ) {}

  ngOnInit() {
    this.usuario = this.usuarioService.obterUsuarioLogado();
    this.isAdmin = this.usuarioService.isAdmin();
    
    if (!this.usuario) {
      this.router.navigate(['/login']);
    }
  }

  sair() {
    this.usuarioService.deslogar();
    this.router.navigate(['/login']);
  }

}