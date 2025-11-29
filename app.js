
// Task no#01

var numbers = [12, 5, 8, 17, 24, 39, 40];
var count = 0;

for (var i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    count++;
  }
}

document.writeln(`<h1> Qno#01 : Total even numbers:  ${count}  <br> <br> </h1>`);

// Task No#02 

var arr1 = [1, 2, 2, 3, 4, 4, 5, 6, 1];

for (var i= 0; i<arr1.length; i++){
    for (var j=i+1; j<arr1.length; j++){
        if (arr1[i] == arr1[j]) {
           arr1.splice(j,1)
           j-- 
        }
    }
    }
 document.writeln(`<h1> Qno#02 : After deleting same numbers : ${arr1} <br> <br> </h1>`)
// Task No#03

var raiting = [5,4,8,6,5,6,9,5,3,5,5,8,5];

var countRaiting = 0

for (var i =0; i<raiting.length; i++){
  if (raiting[i] ===5) {
    countRaiting++;
  }
}
document.writeln(`<h1> Qno#03 : 5 Star-raiiting =   ${countRaiting} </h1>`)