// Exercise 1 : Arrays Initialization and property Access
// This is an array of 5 string
let productCategories =[ "Electronics", "Books", "Clothing", "Home", "Sport"];

// a print the first element of the array
console.log(productCategories[0]);

// b print the last element of the array by using lenght (-1 because the length conts fom 1, while the index counts from 0)
console.log(productCategories[productCategories.length - 1]);

// c print the total number of elements in the array
console.log(productCategories.length);

// d change the value of the second element to a new string
productCategories[1] = "Rachel";

// e print the modified array ( the second element Books is replaced by Rachel)
console.log(productCategories);


// Exercise 1: Mutator Methods ( push, pop, shift, unshift, splice)
let inventory =[10, 20, 30];

// a add 40 to the end
inventory.push(40);
console.log(inventory);

// b remove the last element
inventory.pop();
console.log(inventory);

// c add 0 to the beginning 
inventory.unshift(0);
console.log(inventory);

// d remove the firest element
inventory.shift();
console.log(inventory);

// e use splice to remove 20 and inset 25 and 5 in its place
inventory.splice( 1, 1, 25, 35);
console.log(inventory);


// Exercise 3: Shallow Copying and the reference Trap
 let originalScores = [90, 85, 78];

// a create an array originalScores = [90, 85, 78]
console.log(originalScores);

// b create a reference copy of the originalScores array
let referenceCopy = originalScores;
console.log(referenceCopy);

// c modify the first element of referenceCopy to 100
referenceCopy[0] = 100;
console.log(referenceCopy);

// d create a shallow copy spreadCopy using the spread operator (...)
let spreadCopy = [...originalScores];
console.log(spreadCopy);

// e modify the last element of soreadCopy to 50 print both originalScores and spreadCopy to show that they are different
spreadCopy[spreadCopy.length -1] = 50;
console.log(spreadCopy);
originalScores[originalScores.lenght -1]
console.log(originalScores);


// Exerise 4 : Finding Elements by Value and Index
let studentNames = ["Rachel", "Bob", "Charlie", "Rachel", "David"];

// a find the index of the first occurrence of Rachel
let firstRachel = studentNames.indexOf("Rachel");
console.log(firstRachel);

//b find the index of the last occurrence of Rachel
let lastRachel = studentNames.lastIndexOf("Rachel");
console.log(lastRachel);

// c check if the array includes the name "Bob"
let includesBob = studentNames.includes("Bob");
console.log(includesBob);

// d check if the array includes the name "Charlie"
let includesCharlie = studentNames.includes("Charlie");
console.log(studentNames.includes("Charlie"));


// Exercise 5 : Advancing search with conditions (find, findIndex)
 








