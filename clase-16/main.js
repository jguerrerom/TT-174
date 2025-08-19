  let v1 = "Tio Ben: ";
  let v2 = "Recuerda lo siguiente, ";
  let v3 = "un gran poder conlleva una gran responsabilidad.";
  let v4 = "Ten cuidado con el duende verde.";

  const spiderMan = (peligro) => {
    if (peligro) {
      return `Como decia el ${v1} ${v2} ${v3}`;
    } else {
      return `Como decia el ${v1} ${v4}`;
    }
  };

 // document.writeln(spiderMan(false)); // Muestra el mensaje de advertencia


  //Etiqueta de titulos
  const titulo = document.createElement("h1");
  titulo.textContent = spiderMan(false);
  document.body.appendChild(titulo); // Agrega el título al cuerpo del documento

  //crear un boton desde javascript
  const boton = document.createElement("button"); 
  boton.innerText = "Peligro";
 
  document.body.appendChild(boton); // Agrega el botón al cuerpo del documento

  const boton2 = document.createElement("button"); 
  boton2.innerText = "No Peligro";

  //document.body.appendChild(boton2); // Agrega el segundo botón al cuerpo del documento
  const section = document.getElementById("main");
  section.appendChild(boton2); // Agrega el título a la sección principal
