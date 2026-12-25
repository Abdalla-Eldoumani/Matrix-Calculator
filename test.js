// Matrices with known answers for the rank and Gauss-Jordan pages. Run it with: node test.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

// The scripts expect a web page, so give them just enough of one to start
function load(file) {
    const window = {};
    const document = { addEventListener: (event, start) => start() };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, file), 'utf8'), { window, document });
    return window;
}

const { rankOfMatrix } = load('4_matrix_rank/matrix_rank.js');
assert.equal(rankOfMatrix([[0, 0, 1], [0, 0, 0]]), 1);
assert.equal(rankOfMatrix([[0, 1], [0, 2], [1, 0]]), 2);
assert.equal(rankOfMatrix([[1, 2, 0], [2, 4, 1]]), 2);
assert.equal(rankOfMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]]), 2);
assert.equal(rankOfMatrix([[1e-9, 0], [0, 1e-9]]), 2);
assert.ok(Number.isNaN(rankOfMatrix([[1, 2], [3, parseFloat('')]])));

const { gaussJordan } = load('1_Gauss_Jordan_Elimintaion/Gaussien_elimination.js');
// x + y = 5 and x - y = 1
assert.deepEqual(gaussJordan([[1, 1, 5], [1, -1, 1]]), [[1, 0, 3], [0, 1, 2]]);
// the second equation is the first one doubled
assert.deepEqual(gaussJordan([[1, 2, 3], [2, 4, 6]]), [[1, 2, 3], [0, 0, 0]]);
// three equations for two unknowns
assert.deepEqual(gaussJordan([[1, 0, 1], [0, 1, 2], [1, 1, 3]]), [[1, 0, 1], [0, 1, 2], [0, 0, 0]]);

console.log('ok');
