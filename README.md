# Tarea de Testing con React y Vitest

## 📋 Descripción del Proyecto

Ejercicios de testing realizados como tarea de clase para practicar pruebas unitarias en React utilizando Vitest y React Testing Library.

### Componentes y funciones testeadas

1. **Counter Component** - Tests de componente React con interacción de usuario
   - Estado inicial y renderizado
   - Incremento y decremento de contador
   - Límites máximos y mínimos
   - Funcionalidad de reset

2. **DataValidator** - Tests de función pura para cálculo de descuentos
   - Cálculos nominales con diferentes porcentajes
   - Casos borde (0%, 100%)
   - Validación de errores (precios negativos, descuentos inválidos)
   - Precisión decimal

3. **UserPosts** - Tests con mocking de API
   - Simulación de respuestas exitosas
   - Verificación de llamadas HTTP
   - Manejo de errores de red
   - Gestión de listas vacías

## Alumno

- **Estudiante:** Daniel Alonso
- **Curso:** 2º DAM

## 🛠️ Tecnologías Utilizadas

- React 19
- Vite 7
- Vitest 4
- React Testing Library
- jsdom

## 🚀 Ejecutar los Tests

```bash
npm install
npm test
