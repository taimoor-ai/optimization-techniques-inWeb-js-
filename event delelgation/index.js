const grandParent=document.getElementById("grandParent");
const parent=document.getElementById("parent");
const child=document.getElementById("child");


parent.addEventListener("click",()=>{
    console.log("i am parent");
})
child.addEventListener("click",()=>{
    console.log("i am child");
})

grandParent.addEventListener("click",()=>{
    console.log("i am grandparent");
})




document.getElementById("container").addEventListener("click", function (event) {
    console.log(Date.now())
    // Check if a button was clicked
    if (event.target.classList.contains("btn")) {
        let action = event.target.getAttribute("data-action");

        if (action === "alert") {
            alert("Button clicked!");
        } else if (action === "log") {
            console.log("Log button clicked!");
        } else if (action === "change") {
            event.target.textContent = "Changed!";
        }
    }
});