enum EstadoPedido {
  Pendiente = "pendiente",
  Enviado = "enviado",
  Entregado = "entregado"
}

type Prioridad = "baja" | "media" | "alta";

const estado: EstadoPedido = EstadoPedido.Enviado;
const prioridad: Prioridad = "alta";

console.log(`Estado del pedido: ${estado}`);
console.log(`Prioridad: ${prioridad}`);
