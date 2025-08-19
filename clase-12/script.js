//ciclo for
let listaDeCompras= {
  yuca:5,
  papa:10,  
  cebolla:3,
  tomate:8,
  zanahoria:4
};

for(let producto in listaDeCompras){
  console.log(`El producto ${producto} tiene una cantidad de ${listaDeCompras[producto]}`);
} 
