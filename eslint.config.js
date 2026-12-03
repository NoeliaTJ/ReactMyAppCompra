// Importamos la configuración recomendada de ESLint (reglas base de JS)
import js from '@eslint/js'

// Importamos las variables globales del navegador (window, document, console, etc.)
// Para que ESLint no marque errores por usarlas
import globals from 'globals'

// Plugin de React Hooks: detecta errores de uso de useState, useEffect, etc.
import reactHooks from 'eslint-plugin-react-hooks'

// Plugin de React Refresh: avisa si no exportas el componente por defecto
// (necesario para que Vite HMR funcione bien)
import reactRefresh from 'eslint-plugin-react-refresh'

// defineConfig = función de ESLint para definir la configuración
// globalIgnores = archivos/carpetas que ESLint no revisará
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Ignorar la carpeta dist (build de producción)
  globalIgnores(['dist']),

  {
    // A qué archivos se aplica esta configuración: .js y .jsx
    files: ['**/*.{js,jsx}'],

    // Configs que heredamos (se apilan, no se reemplazan)
    extends: [
      js.configs.recommended,            // Reglas básicas de JavaScript
      reactHooks.configs.flat.recommended, // Reglas de React Hooks (exhaustive-deps, etc.)
      reactRefresh.configs.vite,          // Reglas para Vite HMR (export default)
    ],

    languageOptions: {
      // Variables globales disponibles (window, document, fetch, etc.)
      globals: globals.browser,

      parserOptions: {
        // Habilita JSX en el parser (para que no dé error con <div> en .js)
        ecmaFeatures: { jsx: true },
      },
    },
  },
])

