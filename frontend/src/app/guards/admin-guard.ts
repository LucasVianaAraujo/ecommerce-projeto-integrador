import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UsuarioService } from '../services/usuario';

export const adminGuard: CanActivateFn = () => {
  const usuarioService = inject(UsuarioService);
  const router = inject(Router);

  if (usuarioService.isAdmin()) {
    return true; // Libera o acesso
  }

  alert('Acesso negado! Área restrita para administradores.');
  router.navigate(['/home']);
  return false; // Bloqueia o acesso
};