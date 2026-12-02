import React from 'react';
import { screen, fireEvent, within } from '@testing-library/react';
import CartPage from '../../pages/CartPage';
import { renderConContexto, sesionFalsa } from './helpers';

/**
 * Pruebas de renderizado de listas, estado y eventos del carrito.
 * Se usa el CartProvider real, que guarda el carrito en localStorage.
 */
describe('CartPage (carrito de compras)', () => {
    const items = [
        { id: 1, nombre: 'Corte Clásico', precio: 12000, cantidad: 1, esServicio: true },
        { id: 2, nombre: 'Perfilado de Barba', precio: 8000, cantidad: 2, esServicio: true },
        { id: 3, nombre: 'Cera Mate', precio: 9990, cantidad: 1, stock: 1 },
    ];

    const filas = () => screen.getAllByRole('row').slice(1); // sin la fila de encabezados
    const filaDe = (nombre) => screen.getByText(nombre).closest('tr');
    const renderCarrito = () =>
        renderConContexto(<CartPage />, { ruta: '/carrito', auth: sesionFalsa('CLIENTE') });

    beforeEach(() => localStorage.clear());
    afterAll(() => localStorage.clear());

    it('muestra el mensaje de carrito vacío cuando no hay productos', () => {
        renderCarrito();

        expect(screen.getByText('vacío')).toBeTruthy();
        expect(screen.queryByRole('table')).toBeNull();
    });

    it('renderiza una fila por cada producto del carrito', () => {
        localStorage.setItem('cart', JSON.stringify(items));
        renderCarrito();

        expect(filas().length).toBe(3);
        items.forEach((item) => expect(screen.getByText(item.nombre)).toBeTruthy());
        expect(screen.queryByText('vacío')).toBeNull();
    });

    it('calcula el subtotal por fila y el total del pedido', () => {
        localStorage.setItem('cart', JSON.stringify(items));
        renderCarrito();

        expect(within(filaDe('Perfilado de Barba')).getAllByText('$16.000').length).toBe(1);
        // 12.000 + 2 x 8.000 + 9.990 = 37.990 (aparece en subtotal y en total)
        expect(screen.getAllByText('$37.990').length).toBe(2);
    });

    it('el botón "+" aumenta la cantidad y actualiza el total', () => {
        localStorage.setItem('cart', JSON.stringify(items));
        renderCarrito();

        fireEvent.click(within(filaDe('Corte Clásico')).getByRole('button', { name: '+' }));

        expect(within(filaDe('Corte Clásico')).getByText('2')).toBeTruthy();
        expect(screen.getAllByText('$49.990').length).toBe(2);
    });

    it('el botón "-" nunca baja la cantidad de 1', () => {
        localStorage.setItem('cart', JSON.stringify(items));
        renderCarrito();

        fireEvent.click(within(filaDe('Corte Clásico')).getByRole('button', { name: '-' }));

        expect(within(filaDe('Corte Clásico')).getByText('1')).toBeTruthy();
    });

    it('no permite superar el stock de un producto físico', () => {
        localStorage.setItem('cart', JSON.stringify(items));
        renderCarrito();

        expect(within(filaDe('Cera Mate')).getByRole('button', { name: '+' }).disabled).toBeTrue();
    });

    it('al eliminar un producto desaparece de la lista y se guarda en localStorage', () => {
        localStorage.setItem('cart', JSON.stringify(items));
        renderCarrito();

        fireEvent.click(within(filaDe('Cera Mate')).getByRole('button', { name: '🗑️' }));

        expect(filas().length).toBe(2);
        expect(screen.queryByText('Cera Mate')).toBeNull();
        expect(JSON.parse(localStorage.getItem('cart')).map((i) => i.id)).toEqual([1, 2]);
    });
});
