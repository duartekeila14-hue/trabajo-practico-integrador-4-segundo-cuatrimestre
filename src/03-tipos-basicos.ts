const nombre: string = "Lucía";
const edad: number = 20;
const inscripta: boolean = true;
const materias: string[] = ["Programación", "Matemática"];

function mostrarIdentificador(id: string | number): string {
  if (typeof id === "number") {
    return `Identificador numérico: ${id}`;
  }

  return `Identificador textual: ${id}`;
}

console.log(`Nombre: ${nombre}; edad: ${edad}; inscripta: ${inscripta}`);
console.log(`Materias: ${materias.join(", ")}`);
console.log(mostrarIdentificador("A-25"));
console.log(mostrarIdentificador(25));
