const btnLeer = document.querySelector("#btnLeer")
const btnDetener = document.querySelector("#btnDetener")
const btnLimpiar = document.querySelector("#btnLimpiar")
const texto = document.querySelector("#texto")
const idiomaEsp = document.querySelector("#btnEsp")
const idiomaIng = document.querySelector("#btnIng")
const idiomaPor = document.querySelector("#btnPor")
const idiomaFr = document.querySelector("#btnFr")



const rangoVol = document.querySelector("#range1")
const rangoTono = document.querySelector("#range2")

let bandera = false;
let idiomaPredeterminado = "es-AR"

btnLeer.addEventListener("click", ()=>{

    const textoPedido = texto.value
    const mensaje = new SpeechSynthesisUtterance(textoPedido)
    
    mensaje.volume = rangoVol.value /100
    mensaje.rate = rangoTono.value
    mensaje.lang = idiomaPredeterminado

    speechSynthesis.cancel();
    speechSynthesis.speak(mensaje)
    

})

btnDetener.addEventListener("click", ()=>{

    if(!bandera){

        btnDetener.style.backgroundColor = "green"
        btnDetener.style.border= "green"
        btnDetener.innerText = "Seguir"
        speechSynthesis.pause()

        bandera=true
    }
    
    else{

        btnDetener.style.backgroundColor = "red"
        btnDetener.innerText = "Detener"
        speechSynthesis.resume()

        bandera = false


    }
})  

btnLimpiar.addEventListener("click",()=>{
    
    speechSynthesis.cancel()
    texto.value= " "
})

idiomaEsp.addEventListener("click",()=>{

    idiomaPredeterminado = "es-AR"

})

idiomaIng.addEventListener("click",()=>{

    idiomaPredeterminado = "en-US"

})

idiomaPor.addEventListener("click",()=>{

    idiomaPredeterminado = "pt-BR"

})

idiomaFr.addEventListener("click",()=>{

    idiomaPredeterminado = "fr-FR"

})