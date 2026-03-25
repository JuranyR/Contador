const aumentar= document.getElementById("aumentar")
const disminuir= document.getElementById("disminuir")
const valor= document.getElementById("valor")
let contador

aumentar.addEventListener("click", function() {
    disminuir.disabled = false;
    contador = parseInt(valor.textContent)
    valor.textContent = contador + 1
    if (valor.textContent >=10){
        valor.style.color="#007bff"
    }
})

disminuir.addEventListener("click", function() {
    contador = parseInt(valor.textContent)
    if (contador > 0 ) {
        valor.textContent = contador - 1
        if (valor.textContent < 10) {
            valor.style.color="#333"
        }
    } else {
        disminuir.disabled = true;
    }
})



