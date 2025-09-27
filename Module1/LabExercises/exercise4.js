function add(num1, num2) {
return parseFloat(num1) + parseFloat(num2);
}

function subtract (num1, num2)  {
  return parseFloat(num1) - parseFloat(num2);  
}

function multiply(num1, num2) {
    return parseFloat(num1) * parseFloat(num2);
}

function divide(num1, num2) {
    if (num2 == 0) {
        return 'Invalid';
    }

    return parseFloat(num1) / parseFloat(num2);
}
function greet(name = 'Guest') {
return 'Hello', + name;
// return 'Hello,' + name;
// return 'Hello, ${name}!';
// return 'Hello,' .concat(name).concat('!');
}

const nameOfPerson = 'Gandalf'
console.log(add('3three', '7seven'));
console.log(subtract('3', 7));
console.log(multiply(3, '7'));
console.log(divide('3','7'));
console.log(divide('3', '0'));
console.log(divide(7,3));
console.log(greet('Gandalf'))
console.log(greet(nameOfPerson))