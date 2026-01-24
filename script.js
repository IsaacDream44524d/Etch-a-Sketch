const gridContainer = document.querySelector('#sketch-pad');
const brush = document.querySelector('#brush');
const pencil = document.querySelector('#pencil');
const eraserBtn = document.querySelector('#eraser');
const color = document.querySelector('#color-panel');

// the fixed size for the sketch pad 600px
const GRID_SIZE = 500;

// buttons states
let colorMode = 'random';
const fixedColor = 'red'

brush.addEventListener('click', function () {
    alert('Feature Not Added Yet, I Dont Know How To Implement It As Of Now')
})
pencil.addEventListener('click', function () {
    alert('Feature Not Added Yet, I Dont Know How To Implement It As Of Now')
})
eraserBtn.addEventListener('click', () => eraser());
createGrid(1)


// to create the framework, defined by size
// size defines how many squares per side
function createGrid(size) {
    gridContainer.innerHTML = ''; // clear previous gridContainer avoiding duplication

    // created divs in the vertical axis
    for (let i = 0; i < size; i++) {
        const column = document.createElement('div');
        column.classList.add('column');
        // vertical divs with x pxs
        column.style.width = GRID_SIZE / size + 'px';

        // create divs in the horizontal axis
        for (let j = 0; j < size; j++) {
            const row = document.createElement('div');
            row.classList.add('row');
            //horizaontal divs with x pxs, overwrap with the y-axis divs
            row.style.height = GRID_SIZE / size + 'px';
            column.appendChild(row);
        }

        // divs should only exist in predefined container only
        gridContainer.appendChild(column);
    }
}

function displayDimensions(size) {
    let dimension = document.querySelector('.size');
    dimension.textContent = size + 'x' + size;
}

function eraser() {
    let rowNodeList = document.querySelectorAll('.row');
    for (let row of rowNodeList) {
        row.style.backgroundColor = '';
    }
}

function getRandomRgbColor() {
    function randomInteger(max) {
        return Math.floor(Math.random() * (max + 1));
    }

    let r = randomInteger(255);
    let g = randomInteger(255);
    let b = randomInteger(255);

    return `rgb(${r}, ${g}, ${b})`;
}

function enableDrawing() {
    const rowNodeList = document.querySelectorAll('.row');

    function colorBtnMode() {
        if (colorMode === 'random') {
            colorMode = 'fixed';
            color.style.backgroundColor = 'wheat';
            color.style.borderColor = 'white';
            rowNodeList.forEach(row => {
                row.addEventListener('mousemove', () => {
                    row.style.backgroundColor = getRandomRgbColor();
                    //row.style.border = 'none'
                });
            })
        }

        else {
            colorMode = 'random';
            color.style.backgroundColor = '#D6BFA6';
            color.style.borderColor = 'black';
            rowNodeList.forEach(row => {
                row.addEventListener('mousemove', () => {
                    row.style.backgroundColor = fixedColor;
                });
            })

        }
    }

    color.addEventListener('click', ()=> colorBtnMode())
}

slider.oninput = function () {
    let value = this.value;

    createGrid(value);
    displayDimensions(value);
    enableDrawing();
}



