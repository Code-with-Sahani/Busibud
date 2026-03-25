// Question 3 

//  We have a string of charactors and we have to count the maximum no. of unique chartors between the same charactor
function uniqueCharactorCount(str) {

    let maxcount = 0;

    for (let i = 0; i < str.length; i++) {
        for (let j = i + 1; j < str.length; j++) {

            if (str[i] === str[j]) {

                let uniqueCharactors = new Set();

                for (let k = i + 1; k < j; k++) {
                    uniqueCharactors.add(str[k]); 
                }

                
                if (uniqueCharactors.size > maxcount) {
                    maxcount = uniqueCharactors.size;
                }
            }
        }
    }

    return maxcount;
}

console.log(uniqueCharactorCount("ahyjakh")); // 3