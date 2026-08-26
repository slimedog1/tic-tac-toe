const xSign = 'x'
const oSign = 'o'
const winCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

const squares = document.querySelectorAll('[data-square]')
const table = document.getElementById('table')
const winElement = document.getElementById('winText')
const winTextElement = document.querySelector('[data-message-win]')
const resetBtn = document.getElementById('startAgain')

const xPlayerCounter = document.getElementById('player1score')
const oPlayerCounter = document.getElementById('player2score')

const undoButton = document.getElementById('backButton')

let xWins = 0
let oWins = 0

let oTurn
let moveHistory = []

initiate()

resetBtn.addEventListener('click', initiate)
backButton.addEventListener('click', removeLastSign)

function initiate() {
    oTurn = false
    moveHistory = []
    squares.forEach(square => {
        square.classList.remove(xSign)
        square.classList.remove(oSign)
        square.removeEventListener('click', click)
        square.addEventListener('click', click, { once: true })
    })

    putHoverSign()

    winElement.classList.remove('show')
}

function click(event) {
    const square = event.target
    const signNow = oTurn ? oSign : xSign

    putSign(square, signNow)
    moveHistory.push({ square, sign: signNow })

    if (whoWins(signNow)) {
        finish(false)
    } else if (checkDraw()) {
        finish(true)
    } else {
        changeTurn()

        putHoverSign()
    }
}

function putSign(square, signNow) {
    square.classList.add(signNow)
}

function removeLastSign(square, signNow) {
    if (moveHistory === 0) return

    const lastMove = moveHistory.pop()

    lastMove.square.classList.remove(lastMove.sign)

    lastMove.square.removeEventListener('click', click)
    lastMove.square.addEventListener('click', click, { once: true })

    winElement.classList.remove('show')

    changeTurn()
    putHoverSign()
}

function finish(draw) {
    if (draw) {
        winTextElement.innerText = 'Draw!'
    } else {
        winTextElement.innerText = ` ${oTurn ? "O" : "X"} Wins! `
        if (oTurn) {
            oWins++
            oPlayerCounter.innerText = oWins
        } else {
            xWins++
            xPlayerCounter.innerText = xWins
        }
    }
    winElement.classList.add('show')
}



function checkDraw() {
    return [...squares].every(square => {
        return square.classList.contains(xSign) || square.classList.contains(oSign)
    })
}

function changeTurn() {
    oTurn = !oTurn
}

function putHoverSign() {
    table.classList.remove(xSign)
    table.classList.remove(oSign)

    if (oTurn) {
        table.classList.add(oSign)
    } else {
        table.classList.add(xSign)
    }
}

function whoWins(signNow) {
    return winCombos.some(combo => {
        return combo.every(number => {
            return squares[number].classList.contains(signNow)
        })
    })
}
