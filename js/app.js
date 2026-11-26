console.log("Laboratorio 09 listo");

// ===== Ejercicio 2: let, const y arrow functions =====
function sumaES5(a, b) { // ES5
    if (b === undefined) b = 0;
    return a + b;
}

const suma = (a, b = 0) => a + b; // ES6+
console.log(sumaES5(2, 3), suma(2, 3), suma(2)); // 5 5 2
const saludar = (nombre = "invitado") => `Hola, ${nombre}`;
const crearProducto = (nombre, precio) => ({ nombre, precio });
console.log(saludar(), saludar("Ana")); // Hola, invitado Hola, Ana
console.log(crearProducto("Mouse", 45)); // {nombre: 'Mouse', precio: 45}

// Error en rojo: Uncaught TypeError: Assignment to constant variable

const descuento = 0.10;
descuento = 0.20;