const formDados = document.querySelector('#formulario-produto')
const divResultado = document.querySelector('#div-dados')

formDados.addEventListener('submit', (evt) => {
    evt.preventDefault()

    const objFormDados = new FormData(formDados)

    let nome = objFormDados.get('nome')
    let valorCompra = parseFloat(objFormDados.get('valor'))

    let valorVenda = 0

    if (valorCompra < 10) {
        valorVenda = valorCompra * 1.70
    }
    else if (valorCompra <= 30) {
        valorVenda = valorCompra * 1.50
    }
    else if (valorCompra <= 50) {
        valorVenda = valorCompra * 1.40
    }
    else {
        valorVenda = valorCompra * 1.30
    }

    divResultado.innerHTML = `
        Produto: ${nome}<br>
        Valor de Compra: R$ ${valorCompra.toFixed(2)}<br>
        Valor de Venda: R$ ${valorVenda.toFixed(2)}
    `

    formDados.reset()
})