import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from '../components/Counter.jsx';

// NOTA: Recuerda que para testear correctamente el estado, necesitas usar `await` 
// o `findBy...` en casos más complejos, pero para los clics simples, `fireEvent.click`
// suele ser suficiente.

//RECOMENDACION: Sigue el patrón AAA (Arrange, Act, Assert) en cada test para mantener claridad.
//PONER await donde sea necesario, sobretodo en los fireEvent en casos más complejos, pero en estos básicos no es obligatorio
describe('Counter Component', () => {

  // --- TEST 1: Verificar el estado inicial ---
  it('debe renderizar el contador con el valor inicial de 0', () => {
    // ARRANGE: Renderizar el componente
    render(<Counter />);
    
    // ACT: No hay acció
    
    // ASSERT: Verificar el valor en el DOM
    expect(screen.getByTestId('current-count')).toHaveTextContent('0');
  });
    
  // --- TEST 2: Incremento básico (AAA) ---
  it('debe incrementar el contador en 1 al hacer clic', async () => {
    // ARRANGE
    render(<Counter />);
    const incrementButton = screen.getByTestId('btn-incrementar');
    
    // ACT
    //await no es obligatorio aquí pero puede ser útil en casos más complejos
    fireEvent.click(incrementButton);
    
    // ASSERT
    expect(screen.getByTestId('current-count')).toHaveTextContent('1');
  });


  // --- TEST 3: Límite Mínimo (Caso Borde) ---
  it('debe mostrar la advertencia de límite mínimo al iniciar y no permitir decrementar', async () => {
    render(<Counter/>);
    const decrementButton = screen.getByTestId('btn-decrementar');
    const currentCount = screen.getByTestId('current-count');

    expect(currentCount).toHaveTextContent('0');
    expect(decrementButton).toBeDisabled();
    expect(screen.getByTestId('min-warning')).toBeVisible()

    fireEvent.click(decrementButton);

    expect(currentCount).toHaveTextContent('0');
    expect(screen.getByTestId('min-warning')).toBeVisible()
    
  });

  // --- TEST 4: Decremento básico ---
  it('debe decrementar el contador en 1 al hacer clic', async () => {
    // ARRANGE
    render(<Counter initialValue={5}/>);
    const decrementButton = screen.getByTestId('btn-decrementar');
    const currentCount = screen.getByTestId('current-count');
    expect(currentCount).toHaveTextContent('5')

    // ACT
    //await no es obligatorio aquí pero puede ser útil en casos más complejos
    fireEvent.click(decrementButton);
    
    // ASSERT
    expect(screen.getByTestId('current-count')).toHaveTextContent('4');
  });

  // --- TEST 5: Límite Máximo ---
  it('debe mostrar la advertencia de límite máximo al iniciar y no permitir aumentar', async () => {
    // ARRANGE
    render(<Counter initialValue={10}/>);
    const incrementButton = screen.getByTestId('btn-incrementar');
    const currentCount = screen.getByTestId('current-count');
    expect(currentCount).toHaveTextContent('10')
    expect(incrementButton).toBeDisabled()

    // ACT
    //await no es obligatorio aquí pero puede ser útil en casos más complejos
    fireEvent.click(incrementButton);
    
    // ASSERT
    expect(screen.getByTestId('current-count')).toHaveTextContent('10');
    expect(screen.getByTestId('max-warning')).toBeVisible()
    expect(incrementButton).toBeDisabled()
  });

  // --- TEST 6: Incremento hasta el máximo y verificar estado del botón ---
  it('debe aumentar el contador de 0 a 10 y verificar el que boton se deshabilita al llegar al máximo', async () => {
    // ARRANGE
    render(<Counter/>);
    const incrementButton = screen.getByTestId('btn-incrementar');
    const currentCount = screen.getByTestId('current-count');
    expect(currentCount).toHaveTextContent('0')
    expect(incrementButton).toBeEnabled();

    // ACT
    //await no es obligatorio aquí pero puede ser útil en casos más complejos
    for(let i=0; i<10; i++){
      fireEvent.click(incrementButton);
    }
    
    // ASSERT
    expect(screen.getByTestId('current-count')).toHaveTextContent('10');
    expect(screen.getByTestId('max-warning')).toBeVisible();
    expect(incrementButton).toBeDisabled();
  });

  // --- TEST 7: Decremento hasta el mínimo y verificar estado del botón ---
  it('debe decrementar el contador de 10 a 0 y verificar el que boton se deshabilita al llegar al mínimo', async () => {
    // ARRANGE
    render(<Counter initialValue={10}/>);
    const decrementButton = screen.getByTestId('btn-decrementar');
    const currentCount = screen.getByTestId('current-count');
    expect(currentCount).toHaveTextContent('10')
    expect(decrementButton).toBeEnabled();

    // ACT
    //await no es obligatorio aquí pero puede ser útil en casos más complejos
    for(let i=0; i<10; i++){
      fireEvent.click(decrementButton);
    }
    
    // ASSERT
    expect(screen.getByTestId('current-count')).toHaveTextContent('0');
    expect(screen.getByTestId('min-warning')).toBeVisible();
    expect(decrementButton).toBeDisabled();
  });
  // --- TEST 8: Resetear el contador ---
   it('el contador se incrementará en 1 y debe establecerse en 0 cuando se accione el boton reset', async()=>{
    //ARRANGE
    render(<Counter/>)
    const currentCount = screen.getByTestId('current-count');
    const incrementButton = screen.getByTestId('btn-incrementar');
    const resetButton = screen.getByTestId('btn-reset');
    expect(currentCount).toHaveTextContent('0')

    //ACT
    fireEvent.click(incrementButton)
    expect(currentCount).toHaveTextContent('1')
    fireEvent.click(resetButton)

    //ASSERT
    expect(currentCount).toHaveTextContent('0');
   })
});