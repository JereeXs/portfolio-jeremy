import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Contact } from './contact';

async function enviarFormulario(clave: string, fetchFalso: typeof fetch) {
  vi.stubGlobal('fetch', fetchFalso);
  const fixture = TestBed.createComponent(Contact);
  fixture.componentInstance.clave = clave;
  await fixture.whenStable();
  const pagina = fixture.nativeElement as HTMLElement;
  const correo = pagina.querySelector<HTMLInputElement>('#mail')!;
  correo.value = 'cliente@example.com';
  pagina.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
  await vi.waitFor(() => expect(fixture.componentInstance.estado()).not.toBe('enviando'));
  await fixture.whenStable();
  return { correo, aviso: pagina.querySelector('.aviso')?.textContent };
}

describe('Contact', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('envía los datos, avisa y limpia el formulario', async () => {
    const f = vi.fn().mockResolvedValue(new Response('{"success":true}'));
    const { correo, aviso } = await enviarFormulario('clave-prueba', f);
    const datos = f.mock.calls[0][1].body as FormData;
    expect(datos.get('access_key')).toBe('clave-prueba');
    expect(datos.get('email')).toBe('cliente@example.com');
    expect(aviso).toContain('Mensaje enviado');
    expect(correo.value).toBe('');
  });

  it('si el servicio lo rechaza, avisa y conserva lo escrito', async () => {
    const f = vi.fn().mockResolvedValue(new Response('{"success":false}', { status: 400 }));
    const { correo, aviso } = await enviarFormulario('clave-prueba', f);
    expect(aviso).toContain('No se pudo enviar');
    expect(correo.value).toBe('cliente@example.com');
  });

  it('sin clave no envía nada y muestra el error', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const f = vi.fn();
    const { aviso } = await enviarFormulario('', f);
    expect(f).not.toHaveBeenCalled();
    expect(aviso).toContain('No se pudo enviar');
  });
});
