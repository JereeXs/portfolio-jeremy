import { Component, signal } from '@angular/core';
const CLAVE_WEB3FORMS = '9e7e440e-8832-4872-b79d-aa4b31a68a2b';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  clave = CLAVE_WEB3FORMS;
  estado = signal<'inicial' | 'enviando' | 'enviado' | 'error'>('inicial');

  async enviar(evento: Event) {
    // Evita que el navegador recargue la página.
    evento.preventDefault();
    if (this.estado() === 'enviando') return;

    if (!this.clave) {
      console.error('Falta CLAVE_WEB3FORMS en contact.ts');
      this.estado.set('error');
      return;
    }

    const formulario = evento.target as HTMLFormElement;
    const datos = new FormData(formulario);
    datos.append('access_key', this.clave);
    datos.append('subject', 'Nuevo mensaje desde el portafolio');

    this.estado.set('enviando');
    try {
      const respuesta = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: datos,
      });
      const resultado = await respuesta.json();
      if (!respuesta.ok || !resultado.success) throw new Error('Envío rechazado');

      formulario.reset();
      this.estado.set('enviado');
    } catch {
      // No se borra lo escrito para que la persona pueda reintentar.
      this.estado.set('error');
    }
  }
}
