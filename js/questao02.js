const formDados = document.querySelector('#formulario-login')
const divResultado = document.querySelector('#div-dados')

formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const objFormDados = new FormData(formDados)

    let codigo = objFormDados.get('codigo')
    let senha = parseInt(objFormDados.get('senha'))

    if (codigo == "ABCD1234" && senha == 1234) {
        divResultado.innerHTML = "ASSESSO PERMITIDO"
    } else {
        divResultado.innerHTML = "ASSESSO NEGADO"
    }

    formDados.reset()
})