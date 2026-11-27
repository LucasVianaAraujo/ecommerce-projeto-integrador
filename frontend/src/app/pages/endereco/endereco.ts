import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { UsuarioService } from '../../services/usuario';

@Component({
  selector: 'app-endereco',
  standalone: true,
  imports: [ReactiveFormsModule, MatIconModule, RouterLink],
  templateUrl: './endereco.html',
  styleUrl: './endereco.css'
})
export class Endereco implements OnInit {
  enderecoForm: FormGroup;
  usuario: any = null;
  modoEdicao = false;

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private router: Router
  ) {
    this.enderecoForm = this.fb.group({
      cep: ['', Validators.required],
      rua: ['', Validators.required],
      numero: ['', Validators.required],
      complemento: [''],
      bairro: ['', Validators.required],
      cidade: ['', Validators.required],
      estado: ['', [Validators.required, Validators.maxLength(2)]]
    });
  }

  ngOnInit() {
    this.usuario = this.usuarioService.obterUsuarioLogado();

    if (!this.usuario) {
      this.router.navigate(['/login']);
      return;
    }

    // Detecta se entrou pela rota de edição
    this.modoEdicao = this.router.url.includes('editar');

    // Se estiver editando e o usuário já tiver endereço cadastrado, preenche os campos
    if (this.modoEdicao && this.usuario.endereco) {
      this.enderecoForm.patchValue(this.usuario.endereco);
    }
  }

  salvarEndereco() {
    if (this.enderecoForm.valid) {
      const dadosEndereco = this.enderecoForm.value;

      this.usuarioService.atualizarUsuario(this.usuario.id, { endereco: dadosEndereco }).subscribe({
        next: (usuarioAtualizado) => {
          // Atualiza a sessão no localStorage com o novo endereço
          const sessaoAtualizada = { ...this.usuario, ...usuarioAtualizado };
          this.usuarioService.salvarSessao(sessaoAtualizada);

          alert(this.modoEdicao ? 'Endereço atualizado com sucesso!' : 'Endereço definido com sucesso!');
          this.router.navigate(['/perfil']);
        },
        error: (erro) => {
          console.error('Erro ao salvar endereço:', erro);
          alert('Erro ao salvar endereço. Verifique se o json-server está rodando.');
        }
      });
    } else {
      alert('Preencha todos os campos obrigatórios.');
    }
  }
}