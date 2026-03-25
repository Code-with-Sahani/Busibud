// Question 2 

// Given 2D array having 0's & 1; Have the count no. of holes suh that connected 0’s ka group and connection must be in 4 direction only up, down, left & right

function holeCount(strArr) {

    let rows = strArr.length;
    let cols = strArr[0].length;

    let visited = Array.from({ length: rows }, () => Array(cols).fill(false));

    let holes = 0;

    function dfs(r, c) {

        
        if (r < 0 || c < 0 || r >= rows || c >= cols) {
            return;
        }

      
        if (strArr[r][c] !== "0" || visited[r][c]) {
            return;
        }

        visited[r][c] = true;

        dfs(r - 1, c);
        dfs(r + 1, c);
        dfs(r, c - 1);
        dfs(r, c + 1);
    }

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (strArr[i][j] === "0" && !visited[i][j]) {
                holes++;
                dfs(i, j);
            }
        }
    }

    return holes;
}

// console.log(
//   holeCount(["10111", "10101", "11101", "11111"])
// );