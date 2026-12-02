import React from 'react';
import { screen, fireEvent } from '@testing-library/react';
import LoginPage from '../../pages/LoginPage';
import { renderConContexto, sesionFalsa } from './helpers';

/** Pruebas de estado del formulario, renderizado condicional del error y eventos de envío. */
describe('LoginPage (inicio de sesión)', () => {
    const campoCorreo = () => screen.getByPlaceholderText('ejemplo@duoc.cl');
    const campoClave = () => screen.getByPlaceholderText('********');
    const enviar = () => fireEvent.click(screen.getByRole('button', { name: 'Acceder' }));
    const rutas = { '/': 'Pantalla inicio', '/admin': 'Panel interno' };
    const renderLogin = (auth) => renderConContexto(<LoginPage />, { ruta: '/login', auth, rutas });

    it('el estado del formulario cambia cuando el usuario escribe', () => {
        renderLogin(sesionFalsa());

        fireEvent.change(campoCorreo(), { target: { value: 'cliente@barberia.cl' } });
        fireEvent.change(campoClave(), { target: { value: 'cliente123' } });

        expect(campoCorreo().value).toBe('cliente@barberia.cl');
        expect(campoClave().value).toBe('cliente123');
    });

    it('no muestra mensaje de error mientras no haya un error', () => {
        renderLogin(sesionFalsa());

        expect(screen.queryByText('Credenciales inválidas')).toBeNull();
        expect(document.querySelector('.alert-danger')).toBeNull();
    });

    it('muestra el mensaje de error solo cuando el login falla', async () => {
        const auth = sesionFalsa();
        auth.login.and.returnValue(Promise.reject({ response: { data: { mensaje: 'Credenciales inválidas' } } }));
        renderLogin(auth);

        fireEvent.change(campoCorreo(), { target: { value: 'cliente@barberia.cl' } });
        fireEvent.change(campoClave(), { target: { value: 'malaclave' } });
        enviar();

        expect(await screen.findByText('Credenciales inválidas')).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Acceder' }).disabled).toBeFalse();
    });

    it('al enviar llama a login con el correo sin espacios y la contraseña', async () => {
        const auth = sesionFalsa();
        auth.login.and.returnValue(Promise.resolve({ rol: 'CLIENTE' }));
        renderLogin(auth);

        fireEvent.change(campoCorreo(), { target: { value: '  cliente@barberia.cl  ' } });
        fireEvent.change(campoClave(), { target: { value: 'cliente123' } });
        enviar();

        expect(auth.login).toHaveBeenCalledOnceWith('cliente@barberia.cl', 'cliente123');
        expect(await screen.findByText('Pantalla inicio')).toBeTruthy();
    });

    it('redirige al personal interno al panel después de iniciar sesión', async () => {
        const auth = sesionFalsa();
        auth.login.and.returnValue(Promise.resolve({ rol: 'ADMIN' }));
        renderLogin(auth);

        fireEvent.change(campoCorreo(), { target: { value: 'admin@barberia.cl' } });
        fireEvent.change(campoClave(), { target: { value: 'admin123' } });
        enviar();

        expect(await screen.findByText('Panel interno')).toBeTruthy();
    });

    it('si ya hay sesión activa no muestra el formulario', () => {
        renderLogin(sesionFalsa('CLIENTE'));

        expect(screen.queryByRole('button', { name: 'Acceder' })).toBeNull();
        expect(screen.getByText('Pantalla inicio')).toBeTruthy();
    });
});
