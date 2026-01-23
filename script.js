const gridContainer = document.querySelector('#sketch-pad');

// the fixed size for the sketch pad 600px
const GRID_SIZE = 500;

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

    function displayDimensions() {
        let dimensionBox = document.querySelector('.dimension');
        let dimension = document.createElement('span');
        dimension.textContent = size +'x'+ size;
        dimensionBox.appendChild(dimension);
    }

    displayDimensions()
}

createGrid(32);

let rowNodeList = document.querySelectorAll('.row');
rowNodeList.forEach(row => row.addEventListener('mousemove', function() {
    row.classList.add('grid-effect')
}))

function eraser() {
    let rowNodeList = document.querySelectorAll('.row');
    for (let row of rowNodeList) {
        if(row.classList.contains('grid-effect')) {
            row.classList.remove('grid-effect');
        }
    }
}

const eraserBtn = document.querySelector('#eraser');
eraserBtn.addEventListener('click', ()=> eraser());


