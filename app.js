let i=10;
while(i>0){
    console.log(i);
    i--;
}

for(let i=1;i<=20;i++){
    if(i%2 === 0)console.log(`${i} even number`);
}

let i=1;
while(i<=15){
    if(i%2 !== 0) console.log(`${i}  odd number`);
    i++;
}

for(let i=1;i<=10;i++){
    console.log(5*i);
}

let sum=0;

for(let i=1;i<=100;i++){
    sum=sum + i;
}
console.log(sum);

let i=1;
while(i<=50){
    if(i%3 === 0) console.log(i);
    i++;
}

const prompt=require('prompt-sync')();
let num=+(prompt("Enter Number : "));

let i=1;
while(i< num+1){
    if(i%2 === 0) console.log(`${i} number is Even`);
    else console.log(`${i} number is Odd`);
        i++
}

let count=0;
let i=1;
while(i<=100){
    if(i%3 === 0 && i%5 === 0){
        count++;
    }
    i++;
}

console.log(count);

for(let i=1;i<=100;i++){
    console.log(i);
    if(i%7===0){
        break;
    }
}
