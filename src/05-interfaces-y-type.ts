interface Persona {
  nombre: string;
  correo?: string;
}

type Rol = "estudiante" | "docente";

type Usuario = Persona & {
  rol: Rol;
};

const usuario: Usuario = {
  nombre: "Mar",
  rol: "estudiante"
};

console.log(`Nombre: ${usuario.nombre}`);
console.log(`Correo: ${usuario.correo ?? "No informado"}`);
console.log(`Rol: ${usuario.rol}`);
