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

//const descuento = 0.10;
//descuento = 0.20;

// ===== Ejercicio 3: Desestructuración =====
const persona = { nombre: "Ana", edad: 22 };
const { nombre, edad, ciclo = "V" } = persona;

console.log(nombre, edad, ciclo); // Ana 22 V

const [primero, segundo] = [10, 20];

console.log(primero, segundo); // 10 20

const mostrar = ({ nombre, precio }) => `${nombre}: S/ ${precio}`;

console.log(mostrar({ nombre: "Teclado", precio: 89 })); // Teclado: S/ 89

// ===== Ejercicio 4: Spread y rest =====
const base = [1, 2];
// Spread: expandir elementos
const copia = [...base, 3];

console.log(base, copia); // [1, 2] [1, 2, 3]

const producto = { nombre: "Laptop", precio: 2500 };
const oferta = { ...producto, precio: 2300 };

console.log(oferta); // {nombre: 'Laptop', precio: 2300}

// Rest: agrupar argumentos
const sumar = (...nums) => nums.reduce((t, n) => t + n, 0);

console.log(sumar(1, 2, 3, 4)); // 10

const [ganador, ...otros] = ["Ana", "Luis", "Rosa"];

console.log(ganador, otros); // Ana ['Luis', 'Rosa']