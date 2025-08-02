
const Input = document.querySelector("#main-input")
const element = document.querySelector("#paragrafo-alterado")

function cliqueiNoBotão() {

    console.log(Input.value)

    element.innerHTML = Input.value


}

function digiteiNoInput() {

    console.log("digitei  no input")
}