//Функсияе созед, ки ду аргумент мегирад. Ҳарду аргумент ададҳои бутун мебошанд, a ва b. Ҳақиқатро баргардонед, агар яке аз онҳо 10 бошад ё маблағи онҳо 10 бошад.
function checkTen(a, b) {
    return a === 10 || b === 10 || (a + b) === 10;
}
console.log(checkTen(9, 10)); 
console.log(checkTen(9, 9)); 
console.log(checkTen(1, 9)); 
//misoli 1

// Функсияеро нависед, ки тафтиш мекунад, ки ҷамъи ду рақами воридкардаи корбар рақами аслӣ аст ё не
function isPrime(num) {
    if (num <= 1) return false; 
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false; 
    }
    return true; 
}
console.log(isPrime(11)); 
console.log(isPrime(4));
console.log(isPrime(7));
console.log(isPrime(1));
//misoli 2

// Функсияеро нависед, ки рақами N-ро дар пайдарпаии Фибоначчи бармегардонад.
function fibonacciIterative(n) {
    if (n <= 0) return 0; 
    if (n === 1) return 1; 
    let a = 0, b = 1, temp;
    for (let i = 2; i <= n; i++) {
        temp = a + b;
        a = b;
        b = temp;
    }
    return b; 
}
console.log(fibonacciIterative(6)); 
console.log(fibonacciIterative(10));
  
//misoli 3

//Функсияе созед, ки рақами асосӣ ва рақами нишондиҳандаро мегирад ва ҳисобро бармегардонад.
function power(base, exponent) {
    if (exponent === 0) return 1; 
    let result = 1;
    for (let i = 0; i < Math.abs(exponent); i++) {
        result *= base;
    }
    return exponent > 0 ? result : 1 / result; 
}   
console.log(power(2, 3));
console.log(power(5, 0));
console.log(power(2, -2));
//misoli 4

// Функсияеро нависед, ки рақами ду-рақамаро мегирад ва муайян мекунад, ки бузургтарини он аз ду рақами имконпазир иваз мешавад.
function maxSwap(num) {
    let numStr = num.toString();
    if (numStr.length !== 2) return "Input must be a two-digit number";
    let swappedNum = parseInt(numStr[1] + numStr[0]);
    return Math.max(num, swappedNum);
}
console.log(maxSwap(27));
console.log(maxSwap(43));
//misoli 5

//Функсияеро нависед, ки агар дар диапазони додашуда ҳадди аққал як адади ибтидоӣ мавҷуд бошад, ҳақиқӣ баргардонад ва дар акси ҳол, нодуруст аст.
function hasPrimeInRange(start, end) {
    for (let i = start; i <= end; i++) {
        if (isPrime(i)) return true; 
    }
    return false; 
}
console.log(hasPrimeInRange(10, 15));
console.log(hasPrimeInRange(62, 66));
//misoli 6

// Функсияеро нависед, ки маблағи квадратҳоро дар шабакаи квадратии 1^2+...+n^2 ҳисоб мекунад.
function sumOfSquares(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i * i;
    }
    return sum;
}
console.log(sumOfSquares(3));
console.log(sumOfSquares(5));
//misoli 7

//Функсияеро нависед, ки ададро мегирад ва нишондоди норасидаи х-ро ёбад, то ки a ба қудрати x баландшуда баробар b бошад. 
function findMissingExponent(a, b) {
    if (a <= 0 || b <= 0) return "a and b must be positive numbers";
    let x = Math.log(b) / Math.log(a);
    return Number.isInteger(x) ? x : -1;
}
console.log(findMissingExponent(4,1024));
console.log(findMissingExponent(2,1024));
//misoli 8

//Функсияеро нависед, ки ду ададро ҳамчун аргумент қабул кунад ва Бузургтарин тақсимкунандаи умумии ду ададро баргардонад.
function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}
console.log(gcd(3, 5));
console.log(gcd(14, 28));
//misoli 9 

// Функсияе нависед, ки оё ин рақамҳо пайдарпайии арифметикии афзояндаро ташкил медиҳанд ё на.
function isArithmeticSequence(arr) {
    if (arr.length < 2) return false; 
    let diff = arr[1] - arr[0];
    for (let i = 2; i < arr.length; i++) {
        if (arr[i] - arr[i - 1] !== diff) return false;
    }
    return true;
}
console.log(isArithmeticSequence([2, 4, 6, 8]));
console.log(isArithmeticSequence([1, 2, 4, 8]));
//misoli 10

// Функсияе нависед, ки факториали ададхоро хисоб мекунад.
function factorial(n) {
    if (n === 0) return 1;
    return n * factorial(n - 1);
}
console.log(factorial(5));
console.log(factorial(4));
//misoli 11

//Функсияеро нависед, ки ҷамъи рақамҳои адади додашударо меёбад.
function sumOfDigits(num) {
    let sum = 0;
    num = Math.abs(num); 
    while (num > 0) {
        sum += num % 10; 
        num = Math.floor(num / 10); 
    }
    return sum;
}
console.log(sumOfDigits(12345));
console.log(sumOfDigits(4359));
//misoli 12

// Функсияеро созед, ки адади n-ро мегирад ва 10 зарбҳои аввали n-ро бо 1 илова ба он бо вергул ҷудо мекунад, бармегардонад
function firstTenMultiples(n) {
    let result = [];
    for (let i = 1; i <= 10; i++) {
        result.push(n * i + 1);
    }
    return result.join(", ");
}
console.log(firstTenMultiples(7));
console.log(firstTenMultiples(1));
//misoli 13

// Функсияеро созед, ки адади n-ро мегирад ва 10 зарбҳои аввали n-ро бо 1 илова ба он бо вергул ҷудо мекунад, бармегардонад
function isPerfectSquare(num) {
    if (num < 0) return false; 
    let sqrt = Math.sqrt(num);
    return sqrt === Math.floor(sqrt); 
}
console.log(isPerfectSquare(16));
console.log(isPerfectSquare(14));
console.log(isPerfectSquare(25));
//misoli 14

//Функсияеро эҷод кунед, ки миқдори сӯзишвориро бо назардошти масофа ҳисоб мекунад. Як мошин нисбат ба масофаи тайкардааш 10 маротиба миқдори сӯзишворӣ лозим аст.
function calculateFuel(num) {
    if (num < 0) return "Distance must be a positive number";
    return num * 10;
}
console.log(calculateFuel(100));
console.log(calculateFuel(50));
//misoli 15
