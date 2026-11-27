import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = 'http://localhost:3000/usuarios';

  constructor(private http: HttpClient) { }

  cadastrarUsuario(dadosUsuario: any): Observable<any> {
    return this.http.post(this.apiUrl, dadosUsuario);
  }

  isAdmin(): boolean {
    const usuario = this.obterUsuarioLogado();
    return usuario?.role === 'admin';
  }

  fazerLogin(email: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}?email=${email}`);
  }

  // Atualiza dados parciais do usuário (como o endereço) no db.json
  atualizarUsuario(id: string, dados: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}`, dados);
  }

  // --- GERENCIAMENTO DE SESSÃO ---

  salvarSessao(usuario: any) {
    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
  }

  obterUsuarioLogado() {
    const dados = localStorage.getItem('usuarioLogado');
    return dados ? JSON.parse(dados) : null;
  }

  deslogar() {
    localStorage.removeItem('usuarioLogado');
  }
}