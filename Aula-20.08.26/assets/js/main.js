const a = document.querySelector("#formulario")//pegando o formulario

a.addEventListener("submit", function (e){
    e.preventDefault();//previne o comportamento padrão do formulário
    const x = e.target.querySelector("#valorUm")
    const y = e.target.querySelector("#valorDois")//pegando o valor do input email
    const valorUm = Number(x.value)//convertendo o valor do input email para número
    const valorDois = Number(y.value)//convertendo o valor do input email para número
    const w = soma(valorUm, valorDois)//chamando a função soma e passando os valores do input email como parâmetro
    const p = document.createElement("p")//criando um elemento p no html
    alert(`O resultado da soma é: ${w}`)//exibindo o resultado da soma
})

function soma(a,b){
    return (a+b)
}