console.log("Барна");

let one, two;
one = "Hello";
two = "world";
console.log(one, two);

two = one;
console.log(two);

console.log(one, two);

const object = {
    String: "Макс",
    Number: 90,
    Boolean: true,
    Undefined: undefined, 
    Null: null
}

console.log(object);


let isAdult = confirm("Ви досягли повнолітнього віку?");
alert(isAdult);

let names = "Юліана";
let last = "Барна";
let grup = "КН-323";
let year = 2007;

let state = false;

console.log(typeof names);
console.log(typeof last);
console.log(typeof grup);
console.log(typeof year);
console.log(typeof state);

console.log(year);
console.log(state);
console.log(names, last, grup);

let nulle = null;
let indeterminacy = undefined;

console.log(typeof nulle);
console.log(typeof indeterminacy);


let login = prompt("Введіть ваш логін:");
let email = prompt("Введіть ваш email:");
let password = prompt("Введіть ваш пароль:");

let message = "Dear " + login + ", your email is " + email + ", your password is " + password;
alert(message);

let secondMinute = 60;
let secondHour = 60 * secondMinute;
let secondDay = 24 * secondHour;
let secondMonth = 30 * secondDay;

console.log("Секунд у годині:", secondHour);
console.log("Секунд у добі:", secondDay);
console.log("Секунд у місяці:", secondMonth);

console.log(secondHour);
console.log(secondDay);
console.log(secondMonth);