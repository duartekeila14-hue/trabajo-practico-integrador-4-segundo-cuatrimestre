const lenguaje: string = "TypeScript";
const anioCreacion: number = 2012;

function describir(nombre: string, anio: number): string {
  return `${nombre} agrega tipos estáticos a JavaScript; su primera versión apareció en ${anio}.`;
}

console.log(describir(lenguaje, anioCreacion));
