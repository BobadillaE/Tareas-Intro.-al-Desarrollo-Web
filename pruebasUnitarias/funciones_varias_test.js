
const {
  obtenerNulo,
  obtenerUndefined,
  obtenerValorFalsy,
  obtenerValorTruthy,
  crearUsuario,
  crearArrayNombres,
  crearObjetoEstricto
} = require('./funciones-varias.js');


test('debe retornar null', () => {
  expect(obtenerNulo()).toBeNull();
});

test('debe retornar undefined', () => {
  expect(obtenerUndefined()).toBeUndefined();
});

test('debe retornar un valor falsy (0)', () => {
  expect(obtenerValorFalsy()).toBeFalsy();
});

test('debe retornar un valor truthy ("Hola")', () => {
  expect(obtenerValorTruthy()).toBeTruthy();
});

test('debe retornar el objeto de usuario (toEqual)', () => {
  const usuarioEsperado = { 
    id: 1, 
    nombre: "Juan Perez" 
  };
  expect(crearUsuario()).toEqual(usuarioEsperado);
});

test('debe retornar el array de nombres (toEqual)', () => {
  const nombresEsperados = ["Ana", "Luis", "Eva"];
  expect(crearArrayNombres()).toEqual(nombresEsperados);
});

test('debe retornar un objeto con estructura estricta (toStrictEqual)', () => {
  const objetoEsperado = { 
    id: 1, 
    nombre: "Ana", 
    email: undefined
  };
  expect(crearObjetoEstricto()).toStrictEqual(objetoEsperado);
});