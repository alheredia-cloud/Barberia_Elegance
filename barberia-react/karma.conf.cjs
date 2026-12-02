/**
 * Karma ejecuta las pruebas unitarias de componentes React escritas con Jasmine.
 * Las pruebas se compilan antes con Vite (vite.karma.config.js) en karma-dist/specs.js,
 * por eso aquí solo se carga ese archivo. Ejecutar con: npm run test:karma
 */
module.exports = function (config) {
  config.set({
    frameworks: ['jasmine'],
    files: ['karma-dist/specs.js'],
    plugins: ['karma-jasmine', 'karma-jasmine-html-reporter', 'karma-chrome-launcher', 'karma-coverage'],
    // progress: resumen en la terminal; kjhtml: reporte visual en el navegador (modo watch)
    // coverage: informe de cobertura en coverage-karma/ (HTML) y resumen en la terminal
    reporters: ['progress', 'kjhtml', 'coverage'],
    coverageReporter: {
      dir: 'coverage-karma',
      reporters: [{ type: 'html', subdir: 'html' }, { type: 'text-summary' }, { type: 'text', file: 'resumen.txt' }, { type: 'json', subdir: '.', file: 'coverage-final.json' }],
    },
    client: {
      jasmine: { random: false },
      clearContext: false,
    },
    browsers: ['ChromeHeadless'],
    singleRun: true,
    browserConsoleLogOptions: { level: 'warn', terminal: true },
  });
};
