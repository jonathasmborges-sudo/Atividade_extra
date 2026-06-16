// PEGANDO ELEMENTOS DO DOM
const formDados = document.querySelector('#formulario-numero')
const divResultado = document.querySelector('#div-dados')

// CAPTURANDO O EVENTO SUBMIT DO FORMULÁRIO
formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const objFormDados = new FormData(formDados)

    let numero = parseInt(objFormDados.get('numero'))

    if (numero % 3 == 0 && numero % 7 == 0) {
        divResultado.innerHTML = `${numero} é divisível por 3 e por 7`
    } else {
        divResultado.innerHTML = `${numero} não é divisível por 3 e por 7`
    }

    formDados.reset()
})