# Métodos de Jest para Pruebas Unitarias

## Investigación de métodos expect()

### .toEqual()
Compara objetos y arrays de forma profunda. A diferencia de `.toBe()` que usa `===`, este método revisa el contenido completo de estructuras de datos.

**Uso común:** Comparar objetos, arrays o estructuras anidadas.

```javascript
const usuario = { nombre: 'Juan', edad: 25 };
expect(usuario).toEqual({ nombre: 'Juan', edad: 25 }); // ✅ Pasa
```

### .toBeTruthy()
Verifica que un valor sea considerado verdadero en JavaScript. Pasa con cualquier valor excepto: `false`, `0`, `''`, `null`, `undefined`, `NaN`.

**Uso común:** Validar que exista un valor o que una condición se cumpla.

```javascript
expect('texto').toBeTruthy();  // ✅ Pasa
expect(1).toBeTruthy();        // ✅ Pasa
expect(null).toBeTruthy();     // ❌ Falla
```

### .toBeFalsy()
Verifica que un valor sea considerado falso en JavaScript. Pasa con: `false`, `0`, `''`, `null`, `undefined`, `NaN`.

**Uso común:** Validar valores vacíos o condiciones no cumplidas.

```javascript
expect('').toBeFalsy();        // ✅ Pasa
expect(0).toBeFalsy();         // ✅ Pasa
expect('hola').toBeFalsy();    // ❌ Falla
```

### .toBeNull()
Verifica que un valor sea exactamente `null`. Es más específico que `.toBeFalsy()`.

**Uso común:** Validar que una función retorne null en casos específicos.

```javascript
expect(null).toBeNull();       // ✅ Pasa
expect(undefined).toBeNull();  // ❌ Falla
```

### .toBeUndefined()
Verifica que un valor sea exactamente `undefined`.

**Uso común:** Validar propiedades no definidas o funciones sin return.

```javascript
let variable;
expect(variable).toBeUndefined();              // ✅ Pasa
expect({}.propiedadInexistente).toBeUndefined(); // ✅ Pasa
```

### .toThrow()
Verifica que una función lance un error cuando se ejecuta. Elimina la necesidad de usar try-catch en las pruebas.

**Uso común:** Validar manejo de errores y casos excepcionales.

```javascript
// División entre cero
const dividir = (a, b) => {
  if (b === 0) throw new Error('División entre cero');
  return a / b;
};

expect(() => dividir(10, 0)).toThrow('División entre cero'); // ✅ Pasa
```

**Nota importante:** La función debe estar envuelta en una función flecha o callback para que Jest pueda capturar el error.

### .toStrictEqual()
Similar a `.toEqual()` pero más estricto. Verifica tipos exactos y propiedades undefined.

**Diferencias con .toEqual():**
- Verifica que los objetos tengan las mismas claves (incluyendo undefined)
- Distingue entre arrays y objetos con índices numéricos
- Verifica el tipo de objeto (Array vs Object)

```javascript
// .toEqual() vs .toStrictEqual()
const obj1 = { a: undefined, b: 2 };
const obj2 = { b: 2 };

expect(obj1).toEqual(obj2);       // ✅ Pasa (ignora undefined)
expect(obj1).toStrictEqual(obj2); // ❌ Falla (undefined importa)
```

## Aplicación práctica: División entre cero sin try-catch

Anteriormente se usaba try-catch para validar errores:
```javascript
// Método anterior (con try-catch)
test('división entre cero con try-catch', () => {
  try {
    dividir(10, 0);
  } catch(error) {
    expect(error.message).toBe('División entre cero');
  }
});
```

Con `.toThrow()` el código es más limpio:
```javascript
// Método mejorado (sin try-catch)
test('división entre cero con toThrow', () => {
  expect(() => dividir(10, 0)).toThrow('División entre cero');
});
```

## Ventajas de usar estos métodos

1. **Código más legible:** Cada método expresa claramente la intención de la prueba
2. **Menos código repetitivo:** No necesitas escribir lógica adicional de validación
3. **Mensajes de error claros:** Jest proporciona mensajes específicos cuando las pruebas fallan
4. **Mayor precisión:** Métodos como `.toBeNull()` son más específicos que comparaciones genéricas

## Conclusión

Estos métodos de Jest permiten escribir pruebas más expresivas y precisas. La elección del método correcto depende del tipo de validación que necesites:
- Usa `.toBe()` para valores primitivos
- Usa `.toEqual()` para objetos y arrays
- Usa `.toStrictEqual()` cuando necesites comparaciones estrictas
- Usa `.toThrow()` para validar errores sin try-catch
- Usa los métodos específicos (`.toBeNull()`, `.toBeUndefined()`) para mayor claridad en las pruebas
