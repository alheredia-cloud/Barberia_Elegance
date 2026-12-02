import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthContext } from '../../hooks/AuthContext';
import { CartContext, CartProvider } from '../../hooks/CartContext';

/** Imagen mínima embebida para que las pruebas no hagan peticiones de red. */
export const IMG = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';

/** Sesión simulada: reemplaza al AuthProvider real (que llama al backend). */
export const sesionFalsa = (rol = null, extra = {}) => ({
    user: rol ? { nombre: 'Prueba', rol } : null,
    isAuthenticated: !!rol,
    isLoading: false,
    sessionMessage: '',
    hasRole: (...roles) => !!rol && roles.includes(rol),
    login: jasmine.createSpy('login'),
    logout: jasmine.createSpy('logout'),
    ...extra,
});

/**
 * Renderiza un componente con router, sesión y carrito.
 * - carrito: objeto con funciones espía (carrito simulado) o null para usar el CartProvider real.
 * - rutas: pantallas extra para comprobar redirecciones.
 */
export const renderConContexto = (ui, { auth = sesionFalsa(), carrito = null, ruta = '/', rutas = {} } = {}) => {
    const contenido = carrito
        ? <CartContext.Provider value={carrito}>{ui}</CartContext.Provider>
        : <CartProvider>{ui}</CartProvider>;
    return render(
        <AuthContext.Provider value={auth}>
            <MemoryRouter initialEntries={[ruta]}>
                <Routes>
                    <Route path={ruta} element={contenido} />
                    {Object.entries(rutas).map(([path, texto]) => (
                        <Route key={path} path={path} element={<p>{texto}</p>} />
                    ))}
                </Routes>
            </MemoryRouter>
        </AuthContext.Provider>
    );
};
