//1.Calcula el área de un círculo dado su radio
function areaCirculo(radio) {
    if (radio < 0) {
        throw new Error("El radio no puede ser negativo");
    }
    return Math.PI * Math.pow(radio, 2);
}
areaCirculo(5); 
console.log(areaCirculo(5));

//2.Encuentra la hipotenusa de un triángulo rectángulo
function hipotenusa(cateto1, cateto2) {
    if (cateto1 < 0 || cateto2 < 0) {
        throw new Error("Los catetos no pueden ser negativos");
    }
    return Math.sqrt(Math.pow(cateto1, 2) + Math.pow(cateto2, 2));
}
hipotenusa(3, 4);
console.log(hipotenusa(3, 4));

//3.Convierte grados a radianes
function gradosARadianes(grados) {
    return grados * (Math.PI / 180);
}   
gradosARadianes(180);
console.log(gradosARadianes(180));

//4.Calcula seno y coseno de un ángulo en grados
function senoCoseno(grados) {
    let radianes = gradosARadianes(grados);
    return {
        seno: Math.sin(radianes),
        coseno: Math.cos(radianes)
    };
}
senoCoseno(90);
console.log(senoCoseno(90));

//5.Calcula la distancia recorrida por un objeto en caída libre
function distanciaCaidaLibre(tiempo) {
    if (tiempo < 0) {
        throw new Error("El tiempo no puede ser negativo");
    }
    const gravedad = 9.81; 
    return 0.5 * gravedad * Math.pow(tiempo, 2);
}
distanciaCaidaLibre(3);
console.log(distanciaCaidaLibre(3));

//6.Calcula el volumen de una esfera
function volumenEsfera(radio) {
    if (radio < 0) {
        throw new Error("El radio no puede ser negativo");
    }
    return (4/3) * Math.PI * Math.pow(radio, 3);
}
volumenEsfera(5);
console.log(volumenEsfera(5));

//7.Encuentra la distancia entre dos puntos en el plano
function distanciaPuntos(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}
distanciaPuntos(1, 2, 4, 6);
console.log(distanciaPuntos(1, 2, 4, 6));

//8.Calcula la energía cinética de un objeto
function energiaCinetica(masa, velocidad) {
    if (masa < 0) {
        throw new Error("La masa no puede ser negativa");
    }
    return 0.5 * masa * Math.pow(velocidad, 2);
}
energiaCinetica(10, 5);
console.log(energiaCinetica(10, 5));

//9.Calcula el área de un rectángulo conociendo su diagonal y un lado
function areaRectangulo(diagonal, lado) {
    if (diagonal < 0 || lado < 0) {
        throw new Error("La diagonal y el lado no pueden ser negativos");
    }
    if (lado > diagonal) {
        throw new Error("El lado no puede ser mayor que la diagonal");
    }
    let otroLado = Math.sqrt(Math.pow(diagonal, 2) - Math.pow(lado, 2));
    return lado * otroLado;
}
areaRectangulo(5, 3);
console.log(areaRectangulo(5, 3));

//10.Calcula el área de un triángulo conociendo sus tres lados (formula de Heron)
function areaTrianguloHeron(lado1, lado2, lado3) {
    if (lado1 < 0 || lado2 < 0 || lado3 < 0) {
        throw new Error("Los lados no pueden ser negativos");
    }
    let s = (lado1 + lado2 + lado3) / 2; 
    return Math.sqrt(s * (s - lado1) * (s - lado2) * (s - lado3));
}
areaTrianguloHeron(3, 4, 5);
console.log(areaTrianguloHeron(3, 4, 5));