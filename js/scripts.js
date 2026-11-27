console.log("Funciona...");

//querySelector -> retorna ninguno o hasta un elemento que concuerde con el selector

const heading = document.querySelector(".titulo");
console.log(heading);
const heading2 = document.querySelector("#encabezado");
console.log(heading2);

heading.textContent = "Web Applications Development"; //modificar una propiedad del heading
heading.classList.add("nueva-clase"); //agregar una clase

//querySelectorAll -> retorna desde ninguno a todos los elementos que concuerden con el selector

const enlaces = document.querySelectorAll(".navegacion-principal a");
console.log(enlaces);
console.log(enlaces[0]);
enlaces[0].textContent = "Google";
enlaces[0].href = "https://google.com";
enlaces[0].classList.add("nueva-clase");
enlaces[0].classList.remove("prueba");

//getElementById
const heading3 = document.getElementById("encabezado");
console.log(heading3);

//Crear HTML con createElement
//Generar un nuevo enlace
const nuevoEnlace = document.createElement("A"); //Se recomienda poner entre mayusculas la etiqueta a crear
//Agregar el href, textcontent y classes
nuevoEnlace.href = "https://servicioenlinea.ug.edu.ec/SIUG/Account/Login.aspx";
nuevoEnlace.textContent = "SIUG";
nuevoEnlace.classList.add("prueba");
//Agregarlo al documento
const navegacion = document.querySelector(".navegacion-principal");
navegacion.appendChild(nuevoEnlace);
console.log(nuevoEnlace);

//Eventos
//Window - Document
//Window es global, document esta dentro de window
console.log(1);
window.addEventListener("load", function () {
  console.log(2);
}); //añades un listener y cuando el listener se ejecuta se realiza la funcion
//load espera a que el JS y los archivos que dependen del HTML esten listos
document.addEventListener("DOMContentLoaded", function () {
  //Solo espera a que se descargue el html, se utiliza mas esto
  console.log(4);
});
document.addEventListener("DOMContentLoaded", imprimir);

function imprimir() {
  console.log(6);
}

window.onscroll = function () {
  console.log("scrolling");
};

//Seleccionar elementos y asociarles un evento
/*const btnEnviar = document.querySelector(".enviar");
btnEnviar.addEventListener("click", function (evento) {
  //entre () capturamos el evento
  console.log(evento);
  evento.preventDefault(); //por defecto un boton submit recarga la pagina
  //el prevent default me sirve para  validar formulario antes que se envie
  console.log("validando formulario...");
});*/

//Eventos de teclado
//Eventos de los inputs y TextArea
const nombre = document.querySelector("#nombre");
const telefono = document.querySelector("#telefono");
const email = document.querySelector("#email");
const mensaje = document.querySelector("#mensaje");
nombre.addEventListener("change", function () {
  //change se activa cuando deje de escribir y salgo del input
  console.log("escribiendo...");
});
nombre.addEventListener("input", function (e) {
  //input se activa con cada tecla
  console.log("Escribiendo en tiempo real");
  console.log(e);
  console.log(e.target.value);
});
nombre.addEventListener("input", leerTexto);
telefono.addEventListener("input", leerTexto);
email.addEventListener("input", leerTexto);
mensaje.addEventListener("input", leerTexto);

function leerTexto(e) {
  console.log(e.target.value);
  datos[e.target.id] = e.target.value;
  console.log(datos);
}
const datos = {
  nombre: "",
  telefono: "",
  email: "",
  mensaje: "",
};

//Eventos en formularios
//El evento de submit
const formulario = document.querySelector(".formulario");
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  //Validar el formulario
  const { nombre, telefono, email, mensaje } = datos; //destructuring
  // == -> validar el valor pero no valida tipo de dato / === -> valida valor y tipo de dato
  //9 == "9" -> true / 9 === "9" -> false
  if (nombre === "" || telefono === "" || email === "" || mensaje === "") {
    console.log("Todos los campos son obligatorios");
    mostrarError("Todos los campos son obligatorios");
    return; //return corta la ejecucion del codigo
  }

  //Enviar el formulario
  console.log("Enviando formulario...");
  mostrarOK("Formulario enviado correctamente");
});

function mostrarError(mensaje) {
  const error = document.createElement("P");
  error.textContent = mensaje;
  error.classList.add("error");
  formulario.appendChild(error);

  setTimeout(() => {
    error.remove();
  }, 5000);
}

function mostrarOK(mensaje) {
  const correcto = document.createElement("P");
  correcto.textContent = mensaje;
  correcto.classList.add("correcto");
  formulario.appendChild(correcto);

  setTimeout(() => {
    correcto.remove();
  }, 5000);
}
