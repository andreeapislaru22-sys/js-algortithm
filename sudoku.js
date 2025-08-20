const isValidValue = (board, rand, coloana, num) => {
  for (let x = 0; x < 9; x++) {
    if (board[x][coloana] === num) {
      return false;
    }
    if (board[rand][x] === num) {
      return false;
    }
  }
  const colStart = Math.floor(coloana / 3) * 3;
  const rowStart = Math.floor(rand / 3) * 3;

  console.log("colStart :>>", colStart);
  console.log("rowStart :>>", rowStart);

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[i + rowStart][j + colStart] === num) {
        return false;
      }
    }
  }
  return true;
};

const sudokuSolver = (board, rand, coloana) => {
  if (rand === 8 && coloana === 9) {
    return true;
  }
  if (coloana === 9) {
    rand++;
    coloana = 0;
  }
  if (board[rand][coloana] === 0) {
    for (let num = 1; num <= 9; num++) {
      if (isValidValue(board, rand, coloana, num)) {
        board[rand][coloana] = num;
        if (sudokuSolver(board, rand, coloana + 1)) {
          return true;
        }
        board[rand][coloana] = 0;
      }
    }
    return false;
  } else {
    return sudokuSolver(board, rand, coloana + 1);
  }
};

const board = [
  [3, 0, 6, 5, 0, 8, 4, 0, 0],
  [5, 2, 0, 0, 0, 0, 0, 0, 0],
  [0, 8, 7, 0, 0, 0, 0, 3, 1],
  [0, 0, 3, 0, 1, 0, 0, 8, 0],
  [9, 0, 0, 8, 6, 3, 0, 0, 5],
  [0, 5, 0, 0, 9, 0, 6, 0, 0],
  [1, 3, 0, 0, 0, 0, 2, 5, 0],
  [0, 0, 0, 0, 0, 0, 0, 7, 4],
  [0, 0, 5, 2, 0, 6, 3, 0, 0],
];

sudokuSolver(board, 0, 0);
board.forEach((row) => {
  console.log(row.join(""));
});
