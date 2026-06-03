document.body.style.backgroundColor = "purple";

let texto = document.getElementById("conteo");
let boton = document.querySelector(".boton");
let boton2 = document.querySelector(".boton2");
let contador = 0

boton.addEventListener("click",function(){
    contador++;
    texto.innerHTML = contador;

    if(contador>=10){
        document.querySelector(".boton").style.backgroundColor = "red"
    }
})
boton2.addEventListener("click",function(){
    contador--;
    texto.innerHTML = contador;
})
