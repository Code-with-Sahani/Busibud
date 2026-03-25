// Question 1:
// Check the given set of value form a valid binary tree or not 
// strArr= ["(1,2)","(2,3)","(2,7)"]

// Readme => i) each child have maxium of 1 parents ii)each parenrt hav maxmum 2 children iii) have only single roots node i.e. nodes that have no parent.

function isBinaryTree(strArr) {


    let childParent = {}
    let parentChildrenCount = {}

    let nodes = new Set();

    for (let pair of strArr) {

        let cleaned = pair.replace(/[()]/g, "");

        let [child, parent] = cleaned.split(",");

        nodes.add(child);
        nodes.add(parent);

// Condition 1st
        if (childParent[child]) {
            return false;
        }
        childParent[child] = parent;

// Condition 2nd
        if (!parentChildrenCount[parent]) {
            parentChildrenCount[parent] = 0;
        }
        parentChildrenCount[parent]++;

        if (parentChildrenCount[parent] > 2) {
            return false;
        }
    }
// Condition 3rd

    let rootCount = 0;
    for (let node of nodes) {
        if (!childParent[node]) {
            rootCount++;
        }
    }
    return rootCount === 1 ? "true" : "false";
}

// console.log(isBinaryTree(["(A,B)", "(C,B)", "(D,A)"]))