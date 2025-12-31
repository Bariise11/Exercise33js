const header = document.querySelector('#header');
console.log(header)

const text = document.querySelector('.text');
console.log(text)

function changeContent() {
    header.textContent = "Ahmed Ali"
}
function changeElement() {
    text.innerHTML = "I live in Mombasa"
}