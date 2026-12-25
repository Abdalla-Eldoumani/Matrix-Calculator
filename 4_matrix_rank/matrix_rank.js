document.addEventListener('DOMContentLoaded', function () {
    function createMatrixInputs() {
        const rows = parseInt($('#rows').val());
        const cols = parseInt($('#cols').val());
        const matrixForm = $('#matrix-form');
        const inputMatrixDiv = $('#input-matrix');
        matrixForm.empty();
        inputMatrixDiv.empty();
    
        for (let i = 0; i < rows; i++) {
            const row = $('<div class="matrix-row"></div>');
            const inputRowDiv = $('<div class="matrix-row"></div>');
            for (let j = 0; j < cols; j++) {
                const input = $(`<input type="number" class="matrix-element" data-row="${i}" data-col="${j}">`);
                row.append(input);
                
                const cellDiv = $(`<span class="matrix-cell" data-row="${i}" data-col="${j}"></span>`);
                inputRowDiv.append(cellDiv);
            }
            matrixForm.append(row);
            inputMatrixDiv.append(inputRowDiv);
        }
    }

    function calculateMatrixRank() {
        const rows = parseInt($('#rows').val());
        const cols = parseInt($('#cols').val());
        const matrix = [];
    
        for (let i = 0; i < rows; i++) {
            const row = [];
            for (let j = 0; j < cols; j++) {
                const val = parseFloat($(`.matrix-element[data-row="${i}"][data-col="${j}"]`).val());
                $(`.matrix-cell[data-row="${i}"][data-col="${j}"]`).text(val);
                row.push(val);
            }
            matrix.push(row);
        }
        
        const rank = rankOfMatrix(matrix);

        $('#result').text('Rank: ' + rank);
    }

    function rankOfMatrix(matrix) {
        const rows = matrix.length;
        const cols = matrix[0].length;
        // Anything smaller is rounding error, going by the biggest number in the matrix
        const tiny = 1e-10 * Math.max(...matrix.flat().map(Math.abs));
        if (Number.isNaN(tiny)) return NaN; // a cell was left blank
        let rank = 0;

        for (let col = 0; col < cols && rank < rows; col++) {
            let pivot = matrix[rank][col];
            let pivotRow = rank;

            for (let i = rank + 1; i < rows; i++) {
                if (Math.abs(matrix[i][col]) > Math.abs(pivot)) {
                    pivot = matrix[i][col];
                    pivotRow = i;
                }
            }

            // Nothing to divide by, so this row tries the next column
            if (Math.abs(pivot) <= tiny) {
                continue;
            }

            [matrix[rank], matrix[pivotRow]] = [matrix[pivotRow], matrix[rank]];

            for (let i = rank + 1; i < rows; i++) {
                const factor = matrix[i][col] / pivot;
                for (let j = col; j < cols; j++) {
                    matrix[i][j] -= factor * matrix[rank][j];
                }
            }

            rank++;
        }

        return rank;
    }

    // Assign the createMatrixInputs and calculateMatrixRank functions to the global scope
    window.createMatrixInputs = createMatrixInputs;
    window.calculateMatrixRank = calculateMatrixRank;
    window.rankOfMatrix = rankOfMatrix; // for test.js
});
