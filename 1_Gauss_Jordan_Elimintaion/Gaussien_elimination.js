document.addEventListener('DOMContentLoaded', function () {
    function createMatrixInputs() {
        const rows = parseInt($('#rows').val());
        const cols = parseInt($('#cols').val());
        const matrixForm = $('#matrix-form');
        matrixForm.empty();
    
        for (let i = 0; i < rows; i++) {
            const row = $('<div class="matrix-row"></div>');
            for (let j = 0; j < cols; j++) {
                if (j === cols - 1) {
                    row.append('<span class="augmented-divider">|</span>');
                }
                const input = $(`<input type="number" class="matrix-element" data-row="${i}" data-col="${j}">`);
                row.append(input);
            }
            matrixForm.append(row);
        }
    }

    function gaussJordanElimination() {
        const rows = parseInt($('#rows').val());
        const cols = parseInt($('#cols').val());
        const matrix = [];
    
        for (let i = 0; i < rows; i++) {
            const row = [];
            for (let j = 0; j < cols; j++) {
                row.push(parseFloat($(`.matrix-element[data-row="${i}"][data-col="${j}"]`).val()));
            }
            matrix.push(row);
        }
    
        const resultMatrix = gaussJordan(matrix);
        const resultDiv = $('#result');
        resultDiv.empty();
    
        for (let row of resultMatrix) {
            // 12 digits, so 0.9999999999999999 prints as 1
            row = row.map(x => +x.toPrecision(12));
            resultDiv.append($('<div></div>').text(row.slice(0, -1).join(' ') + ' | ' + row.slice(-1)));
        }
    }

    function gaussJordan(matrix) {
        const rowCount = matrix.length;
        const colCount = matrix[0].length;
        // Anything smaller is rounding error, going by the biggest number in the matrix
        const tiny = 1e-10 * Math.max(...matrix.flat().map(Math.abs));
        let i = 0;
        
        for (let col = 0; col < colCount && i < rowCount; col++) {
            // Find the maximum element in the current column
            let maxEl = Math.abs(matrix[i][col]);
            let maxRow = i;
            for (let k = i + 1; k < rowCount; k++) {
                if (Math.abs(matrix[k][col]) > maxEl) {
                    maxEl = Math.abs(matrix[k][col]);
                    maxRow = k;
                }
            }

            // Nothing to divide by, so this row tries the next column
            if (maxEl <= tiny) {
                continue;
            }
        
            // Swap the current row with the row containing the maximum element
            if (maxRow != i) {
                let temp = matrix[i];
                matrix[i] = matrix[maxRow];
                matrix[maxRow] = temp;
            }
        
            // Set the pivot element to 1 by dividing the entire row by pivot
            let pivot = matrix[i][col];
        
            for (let j = 0; j < colCount; j++) {
                matrix[i][j] /= pivot;
            }
        
            // Set the elements above and below the pivot element to 0
            for (let k = 0; k < rowCount; k++) {
                if (k != i) {
                    let factor = matrix[k][col];
                    for (let j = 0; j < colCount; j++) {
                        matrix[k][j] -= factor * matrix[i][j];
                    }
                }
            }

            i++;
        }

        // A row that never found a pivot is all zeros, give or take that error
        for (; i < rowCount; i++) {
            matrix[i].fill(0);
        }
    
        return matrix;
    }
    

    window.createMatrixInputs = createMatrixInputs;
    window.gaussJordanElimination = gaussJordanElimination;
    window.gaussJordan = gaussJordan; // for test.js
});