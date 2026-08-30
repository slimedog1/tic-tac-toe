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

const playHuman = document.getElementById('playHuman')
const playBot = document.getElementById('playBot')

const gameScreen = document.getElementById('gameScreen')
const startMenu = document.querySelector('.start-menu')
const mainMenu = document.getElementById('returnToMenu')

const signMenu = document.getElementById('signMenu')
const playX = document.getElementById('playX')
const playO = document.getElementById('playO')

let xWins = 0
let oWins = 0

let oTurn
let moveHistory = []

let botIsO = true
let vsBot = true

// initiate()

resetBtn.addEventListener('click', restart)
undoButton.addEventListener('click', removeLastSign)

// playBot.addEventListener('click', () => startGame(true))
// playHuman.addEventListener('click', () => startGame(false))

mainMenu.addEventListener('click', returnToMainMenu)

playBot.addEventListener('click', showSignMenu)
playHuman.addEventListener('click', () => startGame(false))

playX.addEventListener('click', () => startGame(true, xSign))
playO.addEventListener('click', () => startGame(true, oSign))

function startGame(versusBot, playerSign) {
    vsBot = versusBot

    if (versusBot) {
        botIsO = playerSign === xSign
    }

    playBot.classList.remove('show')
    playHuman.classList.remove('show')
    signMenu.classList.remove('show')
    gameScreen.classList.add('show')

    initiate()
}

function initiate() {
    oTurn = false
    moveHistory = []
    // botIsO = !botIsO

    squares.forEach(square => {
        square.classList.remove(xSign)
        square.classList.remove(oSign)
        square.removeEventListener('click', click)
        square.addEventListener('click', click, { once: true })
    })

    putHoverSign()

    winElement.classList.remove('show')

    if (vsBot && (oTurn === botIsO)) {
        setTimeout(botPlays, 300)
    }
}

function click(event) {
    const square = event.target
    const signNow = oTurn ? oSign : xSign

    playMove(square, signNow)

}

function botPlays() {
    const availableSquares = checkAvailableSquares()
    let botSquare = availableSquares[Math.floor(Math.random() * availableSquares.length)]
    const signNow = oTurn ? oSign : xSign

    playMove(botSquare, signNow)
}

function playMove(square, sign) {
    putSign(square, sign)
    square.removeEventListener('click', click)
    moveHistory.push({ square, sign: sign })

    if (whoWins(sign)) {
        finish(false)
    } else if (checkDraw()) {
        finish(true)
    } else {
        changeTurn()

        if (vsBot && (oTurn === botIsO)) {
            setTimeout(botPlays, 300)
        }
        putHoverSign()
    }
}

function putSign(square, signNow) {
    square.classList.add(signNow)
}

function removeLastSign(square, signNow) {
    if (moveHistory.length === 1) return

    let lastMove = moveHistory.pop()

    lastMove.square.classList.remove(lastMove.sign)
    lastMove.square.removeEventListener('click', click)
    lastMove.square.addEventListener('click', click, { once: true })

    const botSign = botIsO ? oSign : xSign

    if (lastMove.sign === botSign && moveHistory.length > 0) {
        lastMove = moveHistory.pop()
        lastMove.square.classList.remove(lastMove.sign)
        lastMove.square.removeEventListener('click', click)
        lastMove.square.addEventListener('click', click, { once: true })
    }

    oTurn = lastMove.sign === oSign

    winElement.classList.remove('show')

    // changeTurn()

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

function checkAvailableSquares() {
    return [...squares].filter(square => {
        return !(square.classList.contains(xSign) || square.classList.contains(oSign))
    })
}

function returnToMainMenu() {
    winElement.classList.remove('show')
    gameScreen.classList.remove('show')
    playBot.classList.add('show')
    playHuman.classList.add('show')
    signMenu.classList.remove('show')

    xWins = 0
    oWins = 0
    xPlayerCounter.innerText = xWins
    oPlayerCounter.innerText = oWins
}

function showSignMenu() {
    winElement.classList.remove('show')
    gameScreen.classList.remove('show')
    playBot.classList.remove('show')
    playHuman.classList.remove('show')
    signMenu.classList.add('show')
}

function restart() {
    if (vsBot) {
        showSignMenu()
    } else {
        initiate()
    }
}