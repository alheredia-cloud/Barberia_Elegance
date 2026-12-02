/**
 * Karma ejecuta las pruebas unitarias de componentes React escritas con Jasmine.
 * Las pruebas se compilan antes con Vite (vite.karma.config.js) en karma-dist/specs.js,
 * por eso aquí solo se carga ese archivo. Ejecutar con: npm run test:karma
 */
module.exports = function (config) {
  config.set({
    frameworks: ['jasmine'],
    files: ['karma-dist/specs.js'],
    plugins: ['karma-jasmine', 'karma-jasmine-html-reporter', 'karma-chrome-launcher'],
    // progress: resumen en la terminal; kjhtml: reporte visual en el navegador (modo watch)
    reporters: ['progress', 'kjhtml'],
    client: {
      jasmine: { random: false },
      clearContext: false,
    },
    browsers: ['ChromeHeadless'],
    singleRun: true,
    browserConsoleLogOptions: { level: 'warn', terminal: true },
  });
};
