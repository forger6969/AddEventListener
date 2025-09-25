let numberInput = document.querySelector(`.numberInput`)
let sendBtn = document.querySelector('.sendBtn')
let minusBtn = document.querySelector('.minusBtn')
let plusBtn = document.querySelector('.plusBtn')
let colorInput = document.querySelector('.colorInput')
let numberText = document.querySelector(`.numberP`)

let count = 0;

sendBtn.addEventListener(`click`, () => {

    let numberValue = +numberInput.value
    count = numberValue
    numberText.textContent = numberValue
    numberInput.value = ''
})

plusBtn.addEventListener(`click`, () => {
    count++
    numberText.textContent = count
    plusBtn.style.backgroundColor = `green`
    setTimeout(() => plusBtn.style.backgroundColor = `transparent`, 300);
})

minusBtn.addEventListener(`click`, () => {
    count--
    numberText.textContent = count
    minusBtn.style.backgroundColor = `red`

    setTimeout(() => minusBtn.style.backgroundColor = `transparent`, 300);

})

colorInput.addEventListener(`input`, () => {
    let color = colorInput.value
    numberText.style.color = color
})