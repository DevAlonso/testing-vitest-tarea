
import { describe, it, expect } from 'vitest';
// 💡 IMPORTACIÓN ACTUALIZADA: Usando el nombre correcto de la función
import { calculateDiscount } from '../utils/DataValidator.js';
// Usamos 'describe' para agrupar todos los tests relacionados con la función de descuento.
describe('calculateDiscount', () => {

    // --- Tests de Éxito (Cálculos Nominales) ---
    
    it('debe calcular el precio con un descuento nominal del 20%', () => {
        // ARRANGE (Preparar: Precio de 100, Descuento del 20%)
        const price = 100;
        const discount = 20;

        // ACT (Ejecutar: Llamar a la función)
        const result = calculateDiscount(price, discount);

        // ASSERT (Verificar: El resultado debe ser 80)
        expect(result).toBe(80.00);
    });

    // --- Test 2 Testear con 0% de descuento (Caso Borde)
    it('debe devolver el precio original cuando el descuento es 0% ', () => {
        // ARRANGE (Preparar: Precio de 100, Descuento del 0%)
        const price = 100;
        const discount = 0;

        // ACT (Ejecutar: Llamar a la función)
        const result = calculateDiscount(price, discount);

        // ASSERT (Verificar: El resultado debe ser 100)
        expect(result).toBe(100.00);
    });

    // --- Test 3 Testear con 100% de descuento (Caso Borde) ---
    it('debe devolver 0 cuando el descuento es del 100% ', () => {
        // ARRANGE (Preparar: Precio de 100, Descuento del 100%)
        const price = 100;
        const discount = 100;

        // ACT (Ejecutar: Llamar a la función)
        const result = calculateDiscount(price, discount);

        // ASSERT (Verificar: El resultado debe ser 0)
        expect(result).toBe(0);
    });
    // --- Test 4: Verificar que se lanza un error si el precio inicial es cero o negativo.
    it('debe devolver un error cuando el descuento es 0 o negativo ', () => {
        // ARRANGE
        const priceCero = 0;
        const priceNegativo = -5
        const discount = 80;

        // ACT
        const resultCero = ()=>calculateDiscount(priceCero, discount);
        const resultadoNegativo = ()=>calculateDiscount(priceNegativo, discount);
        // ASSERT
        expect(resultCero).toThrow("Parámetros de entrada inválidos.")
        expect(resultadoNegativo).toThrow("Parámetros de entrada inválidos.")
    });

    // --- Tests 5: Precisión Decimal Verificar que el resultado se redondea correctamente a dos decimales (Punto 13).
    it('debe devolver un número con máximo 2 decimales', () => {
        // ARRANGE
        const price = 50.5;
        const discount = 77;

        // ACT
        const result = calculateDiscount(price,discount)
        // ASSERT
        expect(result.toFixed(2)).toBe(String(result));
    });
    // -- Test 6: testear el toThrow todos los casos posibles
    it('debe comprobar todos los casos que devuelven un error', () => {
        // ARRANGE
        const priceCero = 0;
        const priceNegativo = -5
        const discount = 80;
        const price = 60;
        const discountOver = 120;

        // ACT
        const resultCero = ()=>calculateDiscount(priceCero, discount);
        const resultadoNegativo = ()=>calculateDiscount(priceNegativo, discount);
        const resultadoDescuentoSuperior = ()=>calculateDiscount(price,discountOver)
        // ASSERT
        expect(resultCero).toThrow("Parámetros de entrada inválidos.")
        expect(resultadoNegativo).toThrow("Parámetros de entrada inválidos.")
        expect(resultadoDescuentoSuperior).toThrow("Parámetros de entrada inválidos.")
    });
});