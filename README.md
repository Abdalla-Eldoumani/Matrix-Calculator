# Matrix-Calculator

I wrote this matrix calculator in 2023, and it runs in the browser. It does Gauss-Jordan elimination, Cramer's rule, inverse, rank, determinant, powers, transpose, multiplication, addition and subtraction.

![The Gauss-Jordan page solving three equations, with x = 2, y = 3 and z = -1 in the result box](screenshot.jpg)

[Try it here](https://abdalla-eldoumani.github.io/Matrix-Calculator/). It also works if you download the folder and open `index.html`, as long as you're online, because it loads jQuery from the web. Each operation is one page and one script in its own folder.

`node test.js` checks the rank and Gauss-Jordan scripts on matrices with known answers and prints `ok`.

Every cell needs a number. If you leave one blank, the answer comes out as NaN.
