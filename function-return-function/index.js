const multiplier=(x)=>{
    return function(y){
        console.log(x*y);
        return x*y;
    }
}




const mult=multiplier(5);
console.log(mult(2));


const mult2=multiplier(10);
mult2(12);



//closure

const outerFunction=()=>{
    let outerVar="i am outer variable function";
    console.log(outerVar);
    return function(){
        let innerVar="i am inner ";
        console.log(outerVar);
        console.log(outerVar);
        return function(){
            let inner2Var="i am second inner var";
            console.log(innerVar);
            console.log(inner2Var);
            console.log(outerVar);
        }
    }
}


const first=outerFunction();
const second=first();
second();


function outer(x){
    return function(y){
        return function(z){
            return x+y+z;
        }
    }
}

step1=outer(90);
step2=step1(10);
console.log(step2(-90));


const counter=(x)=>{
    let count =x;
    return ()=>{
        return ++count;
    }
}

let count=counter(90);
console.log(count());
console.log(count());
console.log(count());


const greet=(message)=>{
    return function(name){
        console.log(`${name},${message}`)
    }
}


const saiHi=greet("Hi");
saiHi("Taimoor");

const saiGoodBy=greet("good By");
saiGoodBy("hamza ali Khan")


 function person(name){
     this.name=name;
 }

 const p1=new person("taimoor");


 console.log(p1);


// const person2=(name)=>{
//    this.name=name;
// }   

 
// const p2=new person2("hamza");


// console.log(p2)




const per={
    name:"taimoor",
    regularfunction:function(){
        console.log(this.name);
   },
   arrowFunction:()=>{
    console.log(this.name);
   }
}



per.arrowFunction();
per.regularfunction();





const obj={
   name :"taimoor"
}
function demo(){
    console.log(this);
}

const demo2=()=>{
    console.log(this);
}


demo.apply(obj);
demo2.apply(obj);

