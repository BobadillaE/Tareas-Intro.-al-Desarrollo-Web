
const { sumar, restar, multiplicar, dividir } = require('./operaciones.js');


test('debe sumar dos números correctamente', () => {
  expect(sumar(5, 5)).toBe(10);
});

test('debe restar dos números correctamente', () => {
  expect(restar(10, 5)).toBe(5);
});

test('debe multiplicar dos números correctamente', () => {
  expect(multiplicar(3, 3)).toBe(9);
});

test('debe dividir dos números correctamente', () => {
  expect(dividir(10, 2)).toBe(5);
});


test('debe lanzar un error al dividir por cero (MODO ANTIGUO)', () => {
  let errorCapturado = false;
  
  try {
    dividir(10, 0);
  } catch (error) {
    errorCapturado = true;
  }
  
  expect(errorCapturado).toBe(true);
});