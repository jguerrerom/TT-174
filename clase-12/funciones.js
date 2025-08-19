//funcion sumatoria

function suma(num1, num2) {
    return num1 + num2;
}


function calculadora(num1, num2, operacion) {
    if (operacion === "suma") {
        return suma(num1, num2);
    } else if (operacion === "resta") {
        return num1 - num2;
    } else if (operacion === "multiplicacion") {
        return num1 * num2;
    } else if (operacion === "division") {
        return num1 / num2;
    } else {
        return "Operación no válida";
    }
}


/**
 * Calcula la comisión de un vendedor basado en su salario y la cantidad de libros vendidos.
 * @param {number} salary - El salario base del vendedor.
 * @param {number} booksSold - La cantidad de libros vendidos por el vendedor.
 * @returns {number} - El salario total incluyendo la comisión.
 */
function commission(salary, booksSold) {
    if (booksSold < 20) {
    return salary ;
  }
  if (booksSold == 20) {
    return salary + 100000;
  }
  if (booksSold >=  21 && booksSold <= 50) {
    //  devuelve el resultado en formato modena
    // return salary + 150000;
    // o devuelve el resultado en formato número  
    // return salary + 150000.00;
    // o devuelve el resultado en formato número con coma   
    // return salary + 150000.000;
    // o devuelve el resultado en formato número con coma y dos decimales   
     return (salary + 150000).toFixed(2);
    //return salary + 150000;
  }
  if (booksSold > 50) {
    return salary + 300000;
  }
}

document.writeln(`El resultado de la suma es: ${suma(5, 10)}`);
document.writeln(`El resultado de la calculadora es: ${calculadora(10, 5, "suma")}`);
document.writeln(`El resultado de la comisión es: ${commission(1000000, 25)}`);








//funcion 

function saludar( parametro1, parametro2 ) {
   // instrucciones;

};


//funcion con retorno
let nombreLista= ["Juan", "Ana", "Pedro", "María"];


function sumar() {
}


