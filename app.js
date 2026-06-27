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

function fnc(val1,val2){
    console.log(val1+val2);
}

fnc(2,3)

let exp=function(){
    console.log("Hello");
}
exp()

let arraow=(v1,v2)=>{
    console.log(v1+v2);
}
arraow(2,30);

let fcf=function(val){
    val();
}

fcf(function(){
    console.log("Hello");
})

function hof(val){
 val();
}

hof(function(){
    console.log("Hey")
})

function hofr(){
    return function(){
        console.log("WHat HAppend!");
    }
}

hofr()()

function closers(){
        let a=12;
    return function (){
        console.log(a);
    }
}

closers()();

function getScore(...score){
        let total=0
    score.forEach((val)=>{
        total=total+val;
    })
    return total

}

console.log(getScore(55,60,40,45))