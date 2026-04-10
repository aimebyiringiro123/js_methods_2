//sort() method = used to sort the elements of an array in
//  place and returns the sorted array. 

// The default sort order is ascending, built upon converting the elements into strings, 
// then comparing their sequences of UTF-16 code units values.

//lexicographical order = (alphabet + numbers + symbols) as string 



const fruits = ['banana', 'apple', 'cucumber', 'mango', 'orange'];
const numbers = [1, 2, 6, 4, 9, 4, 3, 5, 8, 7];
numbers.sort((a, b) => b - a);//descending order
fruits.sort();

console.log(fruits);
console.log(numbers);


const peaple = [
    {name: 'John', age: 30},
    {name: 'Aime', age: 25},
    {name: 'Moise', age: 35},
    {name: 'Christian', age: 28},
];

peaple.sort((a, b) => a.age - b.age); //ascending order by age

peaple.sort((a, b) => a.name.localeCompare(b.name)); //ascending order by name

console.log(peaple);
console.log(peaple);


//=========================================

console.log('=========================================');

// shuffle an array = randomize the order of an array's elements

const cards = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

shuffle(cards);

console.log(cards);

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const random = Math.floor(Math.random() * (i + 1)); //random index from 0 to i
        [array[i], array[random]] = [array[random], array[i]]; //swap elements
    }   
    
}


console.log('=========================================');

// ======================= date objectcs ==============================


//date objects = objects that contain values that represent dates and times.
//               these date objects can be changed and formattted in a variety of ways.


//date(year, month, day, hours, minutes, seconds, milliseconds)
//const date = new Date(2026, 3, 10, 22, 13, 23, 23); 

//const date = new Date("2026-04-10T20:13:23.000Z");

const date = new Date();
console.log(date);

const year = date.getFullYear(); //year
console.log(`year is ${year}`);

const month = date.getMonth() + 1; //month
console.log(`month is ${month}`);

const day = date.getDate(); //day
console.log(`day is ${day}`);

const hours = date.getHours(); //hours
console.log(`hours is ${hours}`);

const minutes = date.getMinutes();  //minutes
console.log(`minutes is ${minutes}`);

const dayOfweek = date.getDay(); //day of week
console.log(`today is ${dayOfweek}`); 


const date1 = new Date();

date1.setFullYear(2025);

console.log(`datetime is: ${date1}`);



const date2 = new Date(2024, 0, 1);
const date3 = new Date(2023, 11, 25);

if(date2 >date3){
    console.log("happy new year!")
}



console.log('=========================================');

// closure = a function defined inside of another function
//           the inner function has access to the variables and scope of the outer function
//           allow private variables and state maintenance

//           used frequently in javascript frameworks (react, vue, angular)

function outer(){
    let message = "hi";
    function inner(){
        console.log(message);
    }
    inner();
}
outer();


let count = 0;

function increment(){
    count ++;
    console.log(`count is increased to ${count}`);
}
increment();
increment();
increment();
    

function createCounter(){
    let count = 0;

    function increment(){
        count ++;
        console.log(`count is increased to ${count}`);
    }

    function getCount(){
        return count;
    }
    return{increment, getCount};
}

const counter1 = createCounter();
counter1.increment();
counter1.increment();
counter1.increment();

console.log(`counter1 count is ${counter1.getCount()}`);

//exxample 2 of score
console.log(" ");


function createScore(){
let score = 0;

function increaseScore(points){
    score += points;
    console.log(`score is increased to +${score}pts`);
}

function decreaseScore(points){
    score -= points;
    console.log(`score is decreased to -${score}pts`);
}

function getScore(){
    return score;
}

return {increaseScore, decreaseScore, getScore};
}

const game = createScore();

game.increaseScore(10);
game.increaseScore(20);
game.decreaseScore(5);

console.log(`current score is ${game.getScore()}pts`);  



