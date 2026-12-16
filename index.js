// 1
for (let    i = 1; i < 101; i++) {
    console.log(i);
}
// 2
let n = 15;
let sum = 0;
for(let i = 1; i <= n; i++) {
    sum+= i;
}
console.log("Сума чисел:", sum);
// 3
console.log()
    for(let i = 0, lOrep = 2, rOper = 1; i < 72; i++){
        console.log(`${lOrep} x ${rOper} = ${lOrep * rOper}`);
        rOper++;
        if(rOper == 10) {
            rOper = 1;
            lOrep++;
        }
    }
// 4
for(let i = 576; i <= 977 ; i+=2) {
    console.log(i);
}
// 5
h = 5;
let factorial = 1;

for (let i = 1; i <= h; i++) {
    factorial *= i; h
}

console.log("Факторіал:", factorial);

// while
// 1
let count = 10;

while (count >= 1) {
    console.log(count);
    count --;
}
// 2
let randValue = Math.floor(Math.random() * 10000000);
console.log("Rand Value:", randValue);
let standoff = 0;
while(randValue > 0) {
    standoff += randValue % 10

    randValue = Math.floor(randValue / 10);
}
console.log("Сума цифр",standoff);
// 3
let randValye = Math.floor(Math.random() * 10000000);
console.log("Rand Value:", randValye);
let standoff2 = 0;
while(randValye > 0) {
    standoff2++

    randValye = Math.floor(randValye / 10);
}
console.log("Кількість цифр",standoff2);
// 4
let Y = 100;
let main = 1;
while(main <= Y){
    console.log(main);
    main *= 2;
}
// 5
let secret = 7;
let guess = 0;
while(guess !== secret){
    guess = Math.floor(Math.random() * 10) + 1;
    console.log(guess);
    if(guess < secret){
        console.log("Загадане число більше");
        }
    else if (guess > secret){
        console.log("Загадане число меньше")
    }

}
console.log("Вітаю число вгадане!")

// do while
// 1
let raiti;
do {
    raiti = Math.floor(Math.random() * 21) - 10;
    console.log("Введенно:",raiti);
    }
while(raiti <= 0);
console.log("Додатне число Введенно!");
// 2
let a;
let b;
let op;
let again;
do {
   a = Math.floor(Math.random() * 10) + 1;
   b = Math.floor(Math.random() * 10) + 1;
   op = ["+", "-", "*", "/"][ Math.floor(Math.random() * 4)];
   if
   (op === "+"){
       console.log(a, "+", b, "=", a + b)
   }
    else if
    (op === "-"){
        console.log(a, "-", b, "=", a - b)
    }
   else if
   (op === "*"){
       console.log(a, "*", b, "=", a * b)
   }
   else if
   (op === "/"){
       console.log(a, "/", b, "=", a / b)
       }
       again = Math.random() > 0.5;
}
while (again);
// 3
const minecraft = "1234";
let bravl;
do {
   bravl = ["0000", "1111", "admin", "1234"][Math.floor(Math.random() * 4)];
   console.log("Введений пароль:", bravl);
}
while(bravl !== minecraft);
console.log("Доступ дозволено!");
// 4
let menu;
do {
    console.log("Меню: 1 - старт, 2 - налаштування, 3 допомога, 0 вихід");
    menu = Math.floor(Math.random() * 4);
    console.log("Обрано пункт :", menu);
}
while(menu !== 0);
console.log("Вихід з програми!");
// 5
let random;
do {
    random = Math.floor(Math.random() * 10) + 1;
    console.log("Випало число:", random);
}
while (random !== 7);
console.log("Випало число 7! Цикл завершено.");


