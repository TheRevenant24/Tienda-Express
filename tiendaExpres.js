// Inventario de productos 
const productos = [ 
  { id: 1, nombre: "Café",     categoria: "bebidas",   precio: 12000, stock: 8 }, 
  { id: 2, nombre: "Arroz",    categoria: "granos",    precio: 4500,  stock: 3 }, 
  { id: 3, nombre: "Jabón",    categoria: "aseo",      precio: 3500,  stock: 25 }, 
  { id: 4, nombre: "Leche",    categoria: "bebidas",   precio: 4000,  stock: 2 }, 
  { id: 5, nombre: "Lentejas", categoria: "granos",    precio: 5000,  stock: 15 }, 
  { id: 6, nombre: "Shampoo",  categoria: "aseo",      precio: 9500,  stock: 1 }, 
  { id: 7, nombre: "Té",       categoria: "bebidas",   precio: 8000,  stock: 12 }, 
]; 
  
// Pedidos del mes 
const pedidos = [ 
  { id: 101, cliente: "Ana",   items: [{ productoId: 1, cantidad: 2 }, { productoId: 3, 
cantidad: 1 }] }, 
  { id: 102, cliente: "Luis",  items: [{ productoId: 2, cantidad: 5 }] }, 
  { id: 103, cliente: "Ana",   items: [{ productoId: 4, cantidad: 3 }, { productoId: 7, 
cantidad: 2 }] }, 
  { id: 104, cliente: "Marta", items: [{ productoId: 1, cantidad: 1 }] }, 
  { id: 105, cliente: "Luis",  items: [{ productoId: 5, cantidad: 4 }, { productoId: 6, 
cantidad: 1 }] }, 
];

// Misión 1: Catalogo simple
const catalogoSimple = productos.map(({nombre, precio}) => ({nombre, precio}));

//Misión 2: Alerta de Inventario Bajo
const inventarioBajo = productos.filter(p => p.stock <= 5);
const nombreBajo = inventarioBajo.map(p => p.nombre)

//código simplificado
/*
const nombresBajos = productos
  .filter(p => p.stock <= 5)
  .map(p => p.nombre);
*/

//Misión 3: Valor total del Inventario
const valorTotal = productos.reduce((acumulador, {precio, stock}) => {
    return acumulador + (precio * stock);
}, 0)

//Misión 4: Cuanto Facturo en cada Pedido
const pedidoConTotal = pedidos.map(({id, cliente, items}) =>{     //recorre cada producto
    const total = items.reduce((acumulador, { productoId, cantidad}) => {     //Se suma el valor de los items de cada pedido
        const producto = productos.find(p => p.id === productoId);     //Buscamos en el inventario el producto que coincida
        return acumulador + (producto.precio * cantidad);      //Se multiplica el producto por la cantidad
    }, 0);
    return {id, cliente, total};  //Devolvemos el Resultado final de cada pedido con su respectivo cliente y su total
})

//Misión 5: El mejor cliente y el resumen del mes 
const resumenMes = {
  // 1. Facturación total del mes
  facturacionTotal: pedidoConTotal.reduce((acc, { total }) => acc + total, 0),
  // 2. Número de pedidos
  numeroPedidos: pedidoConTotal.length,
  // 3. Gasto por cliente
  gastoPorCliente: pedidoConTotal.reduce((acc, { cliente, total }) => {
    return {
      ...acc,
      [cliente]: (acc[cliente] || 0) + total
    };
  }, {})
};

//Misión 6: Datos reales desde una API (async/await)
async function traerUsuarios() {
  try {
    // 1. Pedir datos a la API
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");

    // 2. Convertir la respuesta a JSON (arreglo de objetos)
    const usuarios = await respuesta.json();

    // 3. Transformar: quedarnos solo con nombre y correo
    const listaSimple = usuarios.map(({ name, email }) => ({
      nombre: name,
      correo: email
    }));

    // 4. Mostrar resultado
    console.log("Misión 6: Lista de clientes potenciales", listaSimple);
  } catch (error) {
    // 5. Manejo de errores
    console.error("Error al traer usuarios:", error);
  }
}

// Llamar la función
traerUsuarios();

console.log("Misión 1: Catalogo simple", "\nProductos disponibles",catalogoSimple)
console.log("Misión 2: Alerta de Inventario", "\nCantidad en Stock",inventarioBajo,"\nProductos con Stock bajo", nombreBajo)
console.log("Misión 3: Valor total del Inventario","\nEl valor total de los Productos es: ",valorTotal)
console.log("Misión 4: Cuánto facturó en cada pedido","\nEl total de la factura por persona es:",pedidoConTotal)
console.log("Misión 5: El mejor cliente y el resumen del Mes",resumenMes)
console.log("Misión 6: Datos reales desde la API (async/await)")