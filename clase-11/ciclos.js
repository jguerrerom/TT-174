//ciclo while - mientras

let contador = 0;
while(contador < 10){
    console.log(`El valor del contador es: ${contador}`);
    contador++;
}


//ciclo do while - hacer mientras
let contador2 = 100;
do {
    console.log(`El valor del contador2 es: ${contador2}`);
    contador2++;
}while(contador2 < 10);


//ciclo for - para
for(let i = 0; i < 10; i++){
    console.log(`El valor de i es: ${i}`);
}   

//CICLO FOR CON ARRAYS
let marcas = ['mazda', 'toyota', 'honda', 'nissan', 'chevrolet'];
for(let i = 0; i < marcas.length; i++){
    console.log(`La marca es: ${marcas[i]} ESTA EN LA POSICION: ${i}`);
}

//CICLO DO WHILE CON ARRAYS
let contador3 = 0;      
do {
    console.log(`La marca es: ${marcas[contador3]} ESTA EN LA POSICION: ${contador3}`);
    contador3++;
}while(contador3 < marcas.length);

//CICLO WHILE CON ARRAYS
let contador4 = 0;          
while(contador4 < marcas.length){
    console.log(`La marca es: ${marcas[contador4]} ESTA EN LA POSICION: ${contador4}`);
    contador4++;
}   