const person={
    name:"taimoor",
    age:20,
    greet:function(age){
        console.log(this.name)
       console.log(age)
    }
}
// person.greet(90);
// person.greet.apply({name:"hamza ali khan"},[89])



const demoFunction=function(name,age){
    console.log(this.name);
    console.log(this.age);
}

// demoFunction.apply({name:"taimoor",
//     age:89
// },["hamza",78]);

// demoFunction.call({name:"taimoor",
//     age:89
// },"taimoor",90,56);



//browing functio from the objects
const user1={
    name:"taimoor",
    print:function(age){
           console.log(`my name is ${this.name} and age is ${age}`)
    }
}
  
user1.print(78);
const user2={
    name:"hamza"
}


user1.print.apply(user2,[90]);



// const intervalId=setInterval(() => {
//     console.log("hi taimoor")
// }, 2000);



// setTimeout(()=>{
//     clearInterval(intervalId);
//     console.log("is clear......")
// },10000)


function debounce(func,delay){
   let timer;
  
   return (...args)=>{
    clearTimeout(timer);
   timer=setTimeout(() => {
    console.log(this)
         func.apply(this,args);
   }, delay);
   }
}
document.getElementById("input").addEventListener("input",debounce((event)=>{
  console.log("searching for : ",event.target.value);
},1000))



// 







 