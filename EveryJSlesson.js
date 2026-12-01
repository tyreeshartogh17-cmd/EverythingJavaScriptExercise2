// TODO: Create a function called sum. The function will take in a parameter andcalculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Makesureto test your code effectively. 

// calc 0 -> parameter
// check if its a number
function sum(p){
    if (typeof p != 'number') return'The value passed is not a number'
    let count
    for (let i = 0; i < p; i++) {
        count+=i
    }
    return count
}
console.log(factorial)
sum(5) //underfined+
// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24
function factorial(num){
    for(let i = 1; i <= 4; i ++);
}


// TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25
function funkyMath (a,b,c,d){
    if (a && b && c && d); 
}

// TODO: Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()

let numbers = [1,2,33,45,6,44]
let oddNumbers = []
for (const key in numbers){
    if (numbers[key] % 2 !=0){
        oddNumbers.push(numbers[key])
        numbers.splice(key,1)
    }
}
console.log(oddNumbers);
console.log(numbers);
// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
let me = {
    firstName:"Tyrees",
    lastName:"Hartogh",
    age:26,
    favouriteColour:"Green"
}

// TODO: Create and add a new property and value of ‘favourite food’ to the object. 
 me.favouriteFood = 'gatsby'
 delete me.age

// TODO: . Now delete the age property from the object.
const number =[1, 2, 33, 45, 6, 44];
const evenNumber= number.filter(num =>num % 2 ===0);

number.sort (function(a, b){return a -b});
console.log(number);
console.log(evenNumber);

