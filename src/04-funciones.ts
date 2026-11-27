function sumar(izquierda: number, derecha: number): number {
  return izquierda + derecha;
}

function presentar(nombre: string, apellido?: string): string {
  return apellido ? `${nombre} ${apellido}` : nombre;
}

function saludar(nombre: string = "Mundo"): string {
  return `¡Hola, ${nombre}!`;
}

console.log(`Suma: ${sumar(4, 6)}`);
console.log(`Presentación completa: ${presentar("Julia", "Pérez")}`);
console.log(`Presentación sin apellido: ${presentar("Julia")}`);
console.log(saludar());
console.log(saludar("Tomás"));
