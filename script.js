document.addEventListener('DOMContentLoaded', () => {
    const boardElement = document.getElementById('sudoku-board');
    const newGameButton = document.getElementById('new-game');
    const solveButton = document.getElementById('solve');
    const validateButton = document.getElementById('validate');
    const resetButton = document.getElementById('reset');

    const N = 9;
    let board = [];
    let solution = [];
    let userBoard = [];

    function createBoard() {
        boardElement.innerHTML = '';
        for (let i = 0; i < N; i++) {
            for (let j = 0; j < N; j++) {
                const cell = document.createElement('div');
                cell.classList.add('cell');
                const input = document.createElement('input');
                input.setAttribute('type', 'text');
                input.setAttribute('maxlength', '1');
                input.dataset.row = i;
                input.dataset.col = j;
                cell.appendChild(input);
                boardElement.appendChild(cell);
            }
        }
    }

    function generatePuzzle() {
        board = Array(N).fill(null).map(() => Array(N).fill(0));
        solveSudoku(board); // Create a full solution
        solution = board.map(row => [...row]); // Store the solution

        // Remove numbers to create the puzzle
        let puzzle = board.map(row => [...row]);
        let cellsToRemove = 40; // Difficulty
        while (cellsToRemove > 0) {
            let row = Math.floor(Math.random() * N);
            let col = Math.floor(Math.random() * N);
            if (puzzle[row][col] !== 0) {
                puzzle[row][col] = 0;
                cellsToRemove--;
            }
        }
        board = puzzle;
        userBoard = board.map(row => [...row]);
        fillBoard(userBoard);
    }

    function fillBoard(currentBoard) {
        const inputs = boardElement.querySelectorAll('input');
        inputs.forEach(input => {
            input.classList.remove('given', 'incorrect', 'correct');
        });

        for (let i = 0; i < N; i++) {
            for (let j = 0; j < N; j++) {
                const index = i * N + j;
                if (currentBoard[i][j] !== 0) {
                    inputs[index].value = currentBoard[i][j];
                    if (board[i][j] !== 0) { // Original puzzle numbers
                        inputs[index].classList.add('given');
                        inputs[index].disabled = true;
                    }
                } else {
                    inputs[index].value = '';
                    inputs[index].disabled = false;
                }
            }
        }
    }

    function solveSudoku(b) {
        for (let row = 0; row < N; row++) {
            for (let col = 0; col < N; col++) {
                if (b[row][col] === 0) {
                    let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
                    shuffle(nums);
                    for (let num of nums) {
                        if (isValid(b, row, col, num)) {
                            b[row][col] = num;
                            if (solveSudoku(b)) {
                                return true;
                            }
                            b[row][col] = 0;
                        }
                    }
                    return false;
                }
            }
        }
        return true;
    }

    function isValid(b, row, col, num) {
        for (let i = 0; i < N; i++) {
            if (b[row][i] === num || b[i][col] === num) {
                return false;
            }
        }
        const startRow = Math.floor(row / 3) * 3;
        const startCol = Math.floor(col / 3) * 3;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (b[startRow + i][startCol + j] === num) {
                    return false;
                }
            }
        }
        return true;
    }

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function handleInput(e) {
        const input = e.target;
        const row = parseInt(input.dataset.row);
        const col = parseInt(input.dataset.col);
        let value = input.value;

        if (value === '' || (value >= '1' && value <= '9')) {
            userBoard[row][col] = value === '' ? 0 : parseInt(value);
            input.classList.remove('incorrect');
        } else {
            input.value = '';
            userBoard[row][col] = 0;
        }
    }

    newGameButton.addEventListener('click', generatePuzzle);
    solveButton.addEventListener('click', () => fillBoard(solution));
    resetButton.addEventListener('click', () => fillBoard(board));

    validateButton.addEventListener('click', () => {
        const inputs = boardElement.querySelectorAll('input');
        let isCompleteAndCorrect = true;
        for (let i = 0; i < N; i++) {
            for (let j = 0; j < N; j++) {
                const index = i * N + j;
                const input = inputs[index];
                const val = userBoard[i][j];
                if (val !== 0) {
                    if (val === solution[i][j]) {
                        input.classList.remove('incorrect');
                    } else {
                        input.classList.add('incorrect');
                        isCompleteAndCorrect = false;
                    }
                } else {
                    isCompleteAndCorrect = false; // Incomplete
                }
            }
        }
        if(isCompleteAndCorrect) {
            alert('Congratulations! You solved the puzzle!');
        }
    });

    boardElement.addEventListener('input', handleInput);

    // Initial setup
    createBoard();
    generatePuzzle();
});
