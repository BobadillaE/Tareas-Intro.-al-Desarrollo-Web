
function saludar_usuario(nombre) {
    console.log(`Hola, ${nombre}! Bienvenido al curso de programación.`);
}

function repetir_texto(texto, veces){
    return (texto + " ").repeat(veces);
}

function invertir_palabra(palabra){
    const splitPalabra = palabra.split("");
    const reversePalabra = splitPalabra.reverse();
    
    return reversePalabra.join("");
}

function contar_vocales(texto){
    let contador=0;
    const vocales = "aeiou";

    for (const letra of texto.toLowerCase()) {
                if (vocales.includes(letra)) {
            contador += 1;
        }
    }

    return contador;
}

function mayusculas_y_minusculas(texto){
    const arregloTexto = [texto.toLowerCase(),texto.toUpperCase()];
    return arregloTexto;
}

function promedio_lista(numeros){
    if (numeros.length ===0){
        return 0;
    }

    let suma=0;
    for (const numero of numeros){
        suma += numero;
    }
    return suma / numeros.length;

}

function maximo_y_minimo(numeros){
    const maximo = Math.max(...numeros);
    const minimo = Math.min(...numeros)

    return [maximo, minimo];
}

function filtrar_pares(numeros){
    return numeros.filter(n => n % 2 == 0)
}

function sumar_elementos_texto (lista_textos){
    return lista_textos.join(" ");
}

function buscar_elemento(lista,elemento){
    return lista.includes(elemento);
}

function contar_palabras(frase) {
    const palabras = frase.split(" ");
    return palabras.length;
}

function duplicar_elementos(lista){
    return lista.map(n => n*2)
}

function capitalizar_palabras(frase){
    const palabras = frase.split(" ");
    const palabraMayuscula = palabras.map(palabra =>{
        return palabra[0].toUpperCase() + palabra.slice(1);
    });
    return palabraMayuscula.join(" ");

}

function mezclar_listas(lista1, lista2){
    const combinada = [];
    for (let i=0; i < Math.min(lista1.length, lista2.length);i++){
        combinada.push(lista1[i]);
        combinada.push(lista2[i]);
    }

    return combinada;
}

function contar_frecuencia(lista){
    const conteo = {};
    for (const item of lista){
        if (item in conteo){
            conteo[item] += 1;
        } else {
            conteo[item] = 1;
        }
    }
    return conteo;
}