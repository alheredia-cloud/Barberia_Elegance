import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import istanbul from 'vite-plugin-istanbul';

/**
 * Compila todas las pruebas Jasmine (src/tests/jasmine/*.spec.jsx) en un único archivo
 * que Karma carga en Chrome. Se usa el modo desarrollo de React porque act() no existe
 * en el build de producción.
 */
export default defineConfig({
    plugins: [
        react(),
        // Instrumenta el código de src/ para que Karma pueda medir la cobertura
        istanbul({
            include: 'src/**/*',
            exclude: ['node_modules', 'src/tests/**'],
            extension: ['.js', '.jsx'],
            forceBuildInstrument: true,
        }),
    ],
    mode: 'development',
    define: { 'process.env.NODE_ENV': JSON.stringify('development') },
    build: {
        outDir: 'karma-dist',
        emptyOutDir: true,
        minify: false,
        sourcemap: 'inline',
        lib: {
            entry: 'src/tests/jasmine/index.js',
            formats: ['iife'],
            name: 'PruebasJasmine',
            fileName: () => 'specs.js',
        },
    },
});
