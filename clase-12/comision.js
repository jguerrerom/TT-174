//calcular la comision a vendedores de libros,
//salario fijo de 1.200.000
//comision por 20 libros vendidos: 100.000
//comision por 21 a 50 libros vendidos: 150.000 
//comision por mas de 50 libros vendidos: 300.000
//comision por menos de 20 libros vendidos: 0






function comisionCalc(salary, booksSold){
  if(booksSold <20){
    // Si se venden menos de 20 libros, no hay comisión
    return salary; // Sin comisión
  }

  if(booksSold == 20){
    return salary + 100000; // Comisión por 20 libros vendidos
  }

  if(booksSold >= 21 && booksSold <= 50){
    return salary + 150000; // Comisión por 21 a 50 libros vendidos
  }

  if(booksSold > 50){
    return salary + 300000; // Comisión por más de 50 libros vendidos
  }
};



// Ejemplo de uso 
let salary = 1750000; // Salario base del vendedor
let salaryNet = comisionCalc2(salary, 52); // Cambia el número de libros vendidos según sea necesario

document.writeln(`El salario neto  ${salaryNet} del vendedor es : ${salaryNet}`); // Muestra el resultado en la página web
document.writeln('El salario neto del vendedor es: ' + salaryNet); // Muestra el resultado en la página web

function comisionCalc2(salary, booksSold){
  if(booksSold <20){
    // Si se venden menos de 20 libros, no hay comisión
    return salary; // Sin comisión
  }else if(booksSold == 20){
    return salary + 100000; // Comisión por 20 libros vendidos
  }else if(booksSold >= 21 && booksSold <= 50){
    return salary + 150000; // Comisión por 21 a 50 libros vendidos
  }else if(booksSold > 50){
    return salary + 300000; // Comisión por más de 50 libros vendidos
  }
  
};



function mayorEdad(edad){

  if(edad >= 18){
    // es verdadero
    return "Eres mayor de edad";
  }else{
    // es falso
    return "Eres menor de edad";
  }
};

let edad = 17
document.writeln(`Tu edad es :${edad} años, ${mayorEdad(edad)}`); // Muestra el resultado en la página web

// Y, cuando todas las condiciones deben ser verdaderas
//&&

// O, cuando minimo una de las condiciones debe ser verdadera
//|| 

