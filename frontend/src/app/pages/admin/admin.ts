import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-admin',
  imports: [FormsModule, MatIconModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  private router = inject(Router);

  email = '';
  senha = '';
  ocultarSenha = true;

  entrar() {
    this.router.navigate(['/admin/produtos']);
  }
}
