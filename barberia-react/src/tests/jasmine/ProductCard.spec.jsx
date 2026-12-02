import React from 'react';
import { screen, fireEvent } from '@testing-library/react';
import ProductCard from '../../components/ProductCard';
import { IMG, renderConContexto, sesionFalsa } from './helpers';

/** Pruebas de propiedades (props), eventos y renderizado condicional de la tarjeta de producto. */
describe('ProductCard', () => {
    const producto = {
        id: 7,
        nombre: 'Corte Clásico',
        descripcion: 'Corte con tijera y máquina',
        precio: 12000,
        stock: 5,
        categoria: 'Cortes',
        imagen: IMG,
    };
    let carrito;

    beforeEach(() => {
        carrito = { addToCart: jasmine.createSpy('addToCart') };
    });

    it('muestra el nombre, la categoría, la descripción y el precio recibidos por props', () => {
        renderConContexto(<ProductCard product={producto} />, { carrito });

        expect(screen.getByText('Corte Clásico')).toBeTruthy();
        expect(screen.getByText('Cortes')).toBeTruthy();
        expect(screen.getByText('Corte con tijera y máquina')).toBeTruthy();
        expect(screen.getByText('$12.000')).toBeTruthy();
    });

    it('enlaza la imagen y el botón Detalle con la ruta del producto', () => {
        renderConContexto(<ProductCard product={producto} />, { carrito });

        expect(screen.getByText('Detalle').getAttribute('href')).toBe('/producto/7');
    });

    it('al hacer clic en "Agregar" llama a addToCart con el producto', () => {
        renderConContexto(<ProductCard product={producto} />, { carrito });

        fireEvent.click(screen.getByRole('button', { name: 'Agregar' }));

        expect(carrito.addToCart).toHaveBeenCalledTimes(1);
        expect(carrito.addToCart).toHaveBeenCalledWith(producto);
    });

    it('si no hay stock muestra "Agotado" deshabilitado y no agrega al carrito', () => {
        renderConContexto(<ProductCard product={{ ...producto, stock: 0 }} />, { carrito });

        const boton = screen.getByRole('button', { name: 'Agotado' });
        expect(boton.disabled).toBeTrue();
        fireEvent.click(boton);
        expect(carrito.addToCart).not.toHaveBeenCalled();
    });

    it('usa una descripción por defecto cuando la prop viene vacía', () => {
        renderConContexto(<ProductCard product={{ ...producto, descripcion: '' }} />, { carrito });

        expect(screen.getByText(/Servicio profesional de alta calidad/)).toBeTruthy();
    });

    it('oculta el botón "Agregar" al personal interno (ADMIN o VENDEDOR)', () => {
        renderConContexto(<ProductCard product={producto} />, { carrito, auth: sesionFalsa('VENDEDOR') });

        expect(screen.queryByRole('button', { name: 'Agregar' })).toBeNull();
        expect(screen.getByText('Detalle')).toBeTruthy();
    });
});
