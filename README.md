# Trabajo Práctico Integrador: Investigación en TypeScript

Este proyecto presenta una introducción a TypeScript con seis ejemplos ejecutables. El texto está redactado a partir de la documentación oficial; no se adjuntó material de cátedra para consultar.

## Tema 1: ¿Qué es TypeScript?

- **¿Qué es y quién lo desarrolla?** TypeScript es un lenguaje basado en JavaScript que agrega un sistema de tipos estático. El compilador puede detectar incompatibilidades antes de ejecutar el programa y luego transforma el código para que se pueda ejecutar como JavaScript. Lo desarrolla y mantiene Microsoft como proyecto de código abierto.
- **¿Qué diferencias tiene con JavaScript?** TypeScript permite anotar tipos y comprobarlos durante el desarrollo. JavaScript no exige esas anotaciones y resuelve los tipos en tiempo de ejecución. El código TypeScript no se ejecuta por sí solo en todos los entornos: normalmente se compila o se procesa con una herramienta compatible.
- **¿Qué ventajas ofrece?** Ayuda a detectar errores temprano, documenta las formas esperadas de los datos y mejora el autocompletado y la navegación en el editor. Los tipos se eliminan al generar JavaScript; no reemplazan las validaciones que una aplicación necesite en tiempo de ejecución.
- **¿Cuál es su versión actual?** Al consultar las fuentes el **26 de noviembre de 2026**, la última versión publicada en npm es **7.0.2** (serie 7.0). La versión puede cambiar; se puede comprobar con `npm view typescript version`.

Ejemplo relacionado: [src/01-que-es-typescript.ts](src/01-que-es-typescript.ts).

## Tema 2: Crear y ejecutar un proyecto

- **¿Cómo se instala TypeScript en un proyecto?** Se necesita Node.js y un gestor como npm. En la carpeta del proyecto se puede ejecutar `npm init -y` y luego `npm install --save-dev typescript`. En este proyecto también se instala `tsx` para ejecutar los ejemplos desde sus fuentes.
- **¿Para qué sirve `tsconfig.json`?** Es el archivo de configuración del compilador: especifica, entre otras opciones, qué archivos revisar, el nivel de comprobación, la versión de JavaScript de salida y dónde colocar los archivos compilados. Aquí `rootDir` es `src` y `outDir` es `dist`.
- **¿Qué hace el comando `tsc`?** Es el compilador de TypeScript. `npx tsc` usa la configuración del proyecto, informa errores de tipos y, si no hay errores, genera JavaScript en `dist`. `npx tsc --noEmit` hace la comprobación sin generar archivos.
- **¿Qué diferencia hay entre `tsc`, `tsx` y `node`?** `tsc` comprueba y compila, pero no ejecuta el programa. `tsx` procesa y ejecuta directamente un archivo `.ts`, lo cual resulta práctico durante el desarrollo; no sustituye la comprobación de tipos, que se hace con `tsc`. `node` ejecuta JavaScript. Las versiones recientes de Node.js también pueden quitar algunos tipos de TypeScript directamente, pero esa función no equivale a una comprobación de tipos y no admite sintaxis que requiere transformación, como los `enum` de estos ejemplos. Para mayor compatibilidad, se compila primero con `tsc` y luego se ejecuta el JavaScript, por ejemplo `node dist/06-enums-y-literales.js`.

Comandos de este proyecto:

```bash
npm install
npm run check
npm run build
npm run demo
```

`npm run demo:tema-1` hasta `npm run demo:tema-6` ejecutan cada ejemplo por separado.

Ejemplo relacionado: [src/02-crear-y-ejecutar.ts](src/02-crear-y-ejecutar.ts).

## Tema 3: Tipos básicos

- **¿Qué son `string`, `number` y `boolean`?** Son tipos primitivos: `string` representa texto, `number` números (enteros o decimales) y `boolean` uno de dos valores, `true` o `false`.
- **¿Cómo se declara un array con tipo?** Se puede escribir `string[]` para una lista de textos, o `Array<string>`. El tipo indica qué elementos admite la lista.
- **¿Qué es un tipo unión?** Es un tipo que admite uno entre varios tipos posibles. Por ejemplo, `string | number` permite texto o número; antes de usar una operación específica conviene determinar cuál de los dos valores se recibió.
- **¿Por qué se recomienda evitar `any`?** `any` desactiva gran parte de la comprobación para ese valor, por lo que errores que el compilador podría encontrar quedan ocultos. Es preferible describir los tipos reales o usar `unknown` y comprobar el valor antes de utilizarlo.

Ejemplo relacionado: [src/03-tipos-basicos.ts](src/03-tipos-basicos.ts).

## Tema 4: Funciones

- **¿Cómo se indican los tipos de los parámetros?** Se agrega el tipo después de los dos puntos del nombre del parámetro; por ejemplo, `saludar(nombre: string)`.
- **¿Cómo se indica el tipo de retorno?** Se escribe después de los paréntesis y de dos puntos, por ejemplo, `function sumar(a: number, b: number): number`. TypeScript también puede inferirlo, aunque hacerlo explícito sirve para mostrar el contrato de la función.
- **¿Qué es un parámetro opcional?** Es un parámetro que se puede omitir al llamar la función. Se marca con `?`, como en `apellido?: string`; su valor puede ser `undefined`.
- **¿Qué es un parámetro por defecto?** Es un parámetro con un valor que se usa cuando se omite o se pasa `undefined`, como `idioma: string = "es"`. No es necesario agregar `?` a ese parámetro.

Ejemplo relacionado: [src/04-funciones.ts](src/04-funciones.ts).

## Tema 5: Interfaces y `type`

- **¿Qué es una interfaz y para qué sirve?** `interface` define la forma que debe tener un objeto, indicando las propiedades y sus tipos. Ayuda a compartir y comprobar contratos entre partes del programa.
- **¿Qué es un `type`?** Es un alias para un tipo. Puede nombrar tipos de objeto y, a diferencia de una interfaz, también puede representar uniones, tipos primitivos, tuplas y combinaciones.
- **¿Cómo se declara una propiedad opcional?** Se agrega `?` al nombre de la propiedad, por ejemplo `telefono?: string`. Al leerla, hay que contemplar que no exista.
- **¿Cuándo conviene usar cada uno?** Para describir la forma de un objeto que puede extenderse o componerse mediante herencia, suele ser claro usar `interface`. Para uniones, tipos calculados o cuando se necesita combinar varias formas de tipos, se usa `type`. Ambos pueden describir objetos y se superponen en varios casos: la elección puede seguir la convención del proyecto.

Ejemplo relacionado: [src/05-interfaces-y-type.ts](src/05-interfaces-y-type.ts).

## Tema 6: Enums y tipos literales

- **¿Qué es un `enum`?** Es una lista con nombre de valores relacionados. Puede ser numérico o de cadenas; permite referirse a esos valores mediante nombres como `EstadoPedido.Pendiente`. Un `enum` genera código JavaScript en la salida.
- **¿Qué es un tipo literal?** Es un tipo cuyo valor permitido es exacto, por ejemplo `"pendiente" | "enviado"`. Una unión de literales limita una variable a ese conjunto de alternativas.
- **¿En qué se parecen y en qué se diferencian?** Ambos expresan un conjunto acotado de opciones. Los literales son tipos comprobados durante el desarrollo y se eliminan al compilar; un `enum` también crea una estructura disponible en tiempo de ejecución.
- **¿En qué situaciones se puede usar cada uno?** Una unión de literales es adecuada para opciones pequeñas y simples, sobre todo cuando los valores se transmiten como cadenas. Un `enum` puede ser útil si se necesita una agrupación con nombre y una referencia en tiempo de ejecución. La elección depende de la representación requerida y de las convenciones del proyecto.

Ejemplo relacionado: [src/06-enums-y-literales.ts](src/06-enums-y-literales.ts).

## Fuentes consultadas

Fuentes oficiales consultadas el 26 de noviembre de 2026:

- [TypeScript: página oficial](https://www.typescriptlang.org/)
- [TypeScript: descarga e instalación](https://www.typescriptlang.org/download/)
- [Handbook: TypeScript para principiantes](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html)
- [Handbook: tipos cotidianos](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [Handbook: funciones](https://www.typescriptlang.org/docs/handbook/2/functions.html)
- [Handbook: tipos de objetos](https://www.typescriptlang.org/docs/handbook/2/objects.html)
- [Handbook: enums](https://www.typescriptlang.org/docs/handbook/enums.html)
- [Referencia de `tsconfig.json`](https://www.typescriptlang.org/tsconfig/)
- [Node.js: ejecución de TypeScript](https://nodejs.org/api/typescript.html)
- [npm: paquete TypeScript](https://www.npmjs.com/package/typescript)
- [tsx: documentación del ejecutor](https://tsx.is/)

