console.log("el portafolio esta listo");

{
alert("hola! gracias por visitar mi portafolio.");
}

function toggleExtra() {
    let texto = document.getElementById("textoExtra");
    if (texto.style.display === "none")
    { 
        texto.style.display = "block";
    } 
else {
        texto.style.display = "none"; 
 }
}
