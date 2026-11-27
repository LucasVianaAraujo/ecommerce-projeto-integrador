import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, MatIconModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  ocultarSenha = true;
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', Validators.required]
    });
  }

  toggleSenha() {
    this.ocultarSenha = !this.ocultarSenha;
  }

  fazerLogin() {
    console.log('1. Botão clicado! Form válido?', this.loginForm.valid, this.loginForm.value);

    if (this.loginForm.valid) {
      const email = this.loginForm.value.email.trim();
      const senha = this.loginForm.value.senha.trim();

      this.usuarioService.fazerLogin(email).subscribe({
        next: (usuariosEncontrados) => {
          console.log('2. Servidor respondeu:', usuariosEncontrados);

          if (usuariosEncontrados.length > 0) {
            const usuarioBanco = usuariosEncontrados[0];

            if (usuarioBanco.senha === senha) {
              console.log('3. Senha bateu! Salvando sessão e redirecionando...');
              this.usuarioService.salvarSessao(usuarioBanco);
              alert('Login realizado com sucesso!');
              this.router.navigate(['/perfil']);
            } else {
              alert('Senha incorreta.');
            }
          } else {
            alert('E-mail não encontrado.');
          }
        },
        error: (erro: any) => {
          console.error('Erro ao conectar ao servidor', erro);
          alert('Servidor json está conectado?');
        }
      });
    } else {
      alert('E-mail ou senha inválidos');
    }
  }
}