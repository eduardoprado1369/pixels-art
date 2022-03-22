let pixels = document.getElementsByClassName('pixel')
let black = document.getElementById('black')
let red = document.getElementById('red')
let blue = document.getElementById('blue')
let green = document.getElementById('green')
let pixelBoard = document.getElementById('pixel-board')
let colorPalette = document.getElementById('color-palette')
let colors = document.querySelectorAll('.color')
let clearButton = document.getElementById('clear-board')
black.className = 'color selected'

function selectColor () {
colorPalette.addEventListener('click', function(event){
  console.log(event.target.className)
  for (let index = 0; index < 4; index += 1) {
if (event.target.className == 'color') {
    colors[index].className = 'color'
   event.target.className = 'color selected'
   // console.log('teste') 
} else if (event.target.className == 'color selected') {
    colors[index].className = 'color'
    event.target.className = 'color selected'
    
}
    }
})
}
selectColor()

function useColor () {
    console.log(pixelBoard)
pixelBoard.addEventListener('click',function (event) {
    console.log(black.className)
if (black.className == 'color selected') {
    event.target.style.backgroundColor = 'black'
    console.log('black')
} else if (red.className == 'color selected') {
    event.target.style.backgroundColor = 'red'
    console.log('red')
} else if (blue.className == 'color selected') {
    event.target.style.backgroundColor = 'blue'
    console.log('blue')
} else if (green.className == 'color selected') {
    event.target.style.backgroundColor = 'green'
    console.log('green')
}
}) }
useColor()


clearButton.addEventListener('click', function()
{
for (let index = 0; index < 25; index += 1)
pixels[index].style.backgroundColor = 'white'
}) 

