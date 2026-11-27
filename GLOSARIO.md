# Glosario de TypeScript

## 1. TypeScript

Lenguaje que amplía JavaScript con tipos comprobados durante el desarrollo.

```ts
const curso: string = "TypeScript";
console.log(curso);
```

## 2. Tipo estático

Tipo que el compilador puede comprobar antes de ejecutar el programa.

```ts
const cantidad: number = 3;
console.log(cantidad);
```

## 3. Compilador (`tsc`)

Herramienta que comprueba archivos TypeScript y puede emitir JavaScript.

```bash
npx tsc
```

## 4. `tsconfig.json`

Archivo que configura cómo el compilador procesa el proyecto.

```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

## 5. Tipo primitivo

Tipo básico como `string`, `number` o `boolean`.

```ts
const activo: boolean = true;
console.log(activo);
```

## 6. Array tipado

Lista cuyos elementos deben coincidir con el tipo declarado.

```ts
const colores: string[] = ["azul", "verde"];
console.log(colores);
```

## 7. Tipo unión

Tipo que acepta valores de más de una alternativa.

```ts
let codigo: string | number = 42;
console.log(codigo);
```

## 8. `any`

Tipo que permite cualquier operación y reduce la comprobación estática.

```ts
const dato: any = "sin comprobación";
console.log(dato);
```

Se muestra aquí para reconocerlo; en código normal conviene preferir un tipo específico o `unknown`.

## 9. Parámetro opcional

Parámetro de función que se puede omitir al invocarla.

```ts
function presentar(nombre: string, segundoNombre?: string): string {
  return segundoNombre ? `${nombre} ${segundoNombre}` : nombre;
}

console.log(presentar("Ana"));
```

## 10. Parámetro por defecto

Parámetro al que se asigna un valor si no se proporciona uno.

```ts
function saludar(nombre: string = "Mundo"): string {
  return `Hola, ${nombre}`;
}

console.log(saludar());
```

## 11. Interfaz (`interface`)

Contrato que describe las propiedades que puede tener un objeto.

```ts
interface Libro {
  titulo: string;
}

const libro: Libro = { titulo: "Ejemplo" };
console.log(libro.titulo);
```

## 12. Alias de tipo (`type`)

Nombre que se asigna a un tipo existente, incluso a una unión.

```ts
type Resultado = "correcto" | "incorrecto";
const estado: Resultado = "correcto";
console.log(estado);
```

## 13. Propiedad opcional

Propiedad de objeto marcada con `?`, cuya presencia no es obligatoria.

```ts
interface Perfil {
  apodo?: string;
}

const perfil: Perfil = {};
console.log(perfil.apodo ?? "Sin apodo");
```

## 14. `enum`

Conjunto con nombre de valores constantes relacionados.

```ts
enum Prioridad {
  Baja,
  Alta
}

console.log(Prioridad.Alta);
```

## 15. Tipo literal

Tipo que admite un valor específico o una unión de valores específicos.

```ts
type Direccion = "norte" | "sur";
const rumbo: Direccion = "norte";
console.log(rumbo);
```

