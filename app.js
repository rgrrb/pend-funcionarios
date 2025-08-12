'use strict'

import funcionarios from './funcionarios.json' with {type: 'json'} 

function coletarFuncionarios(funcionario){

    const funcionariosMain = document.getElementById('funcionarios')
    const card = document.createElement('div')
    const img = document.createElement('img')
    const span = document.createElement('span')
    const p = document.createElement('p')
    
    const path = `./img/${funcionario.imagem}`
    img.src = path

    span.textContent = funcionario.nome
    p.textContent = funcionario.cargo
    
    card.appendChild(img)
    card.appendChild(span)
    card.appendChild(p)

    funcionariosMain.appendChild(card)

    console.log("teste")
}

funcionarios.forEach(coletarFuncionarios)

