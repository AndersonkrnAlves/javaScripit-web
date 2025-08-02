/* 

documente -> HTML

getElementById -> trás UM elemento pelo ID
getElementClassName -> Trás todos os elementos com essa CLASS
getElementByTagName -> Trás TODOS os elementos com  essa TAG
getEelemntByName -> Trás TODOS os elementos com esse NAME

querySelector -> Trás UM elemento, o primeiro que encontrar
querySelectorAll -> Trás TODOS os elementos que encontrar
 

*/

const elemets = document.querySelector("#main-input")

elemets.value = 123245
console.log(elemets.value)