const a = document.querySelector("#formulario")//pegando o forms

a.addEventListener("submit", function (e){
    e.preventDefault();
    const x = e.target.querySelector("#peso")
    const y = e.target.querySelector("#altura")
    const peso = Number(x.value)
    const altura = Number(y.value)
    const w = calculaImc(peso, altura)
    const p = document.createElement("p")
    p.innerHTML = `Seu IMC é: ${w.toFixed(2)}`
    const resultado = document.querySelector("#resultado")
    resultado.innerHTML=""
    resultado.appendChild(p)
})

function calculaImc(a,b){
    return (a / (b * b))
}