let box1 = document.querySelector(".box1");
box1.addEventListener("mouseenter",()=>{
    box1.style.backgroundColor = "blue";
});

box1.addEventListener("mouseleave",()=>{
    box1.style.backgroundColor = "red";
});

let box2 = document.querySelector(".box2");
box2.addEventListener("mouseenter",()=>{
    box2.style.backgroundColor = "purple";
});

box2.addEventListener("mouseleave",()=>{
    box2.style.backgroundColor = "red";
});

let box3 = document.querySelector(".box3");
box3.addEventListener("mouseenter",()=>{
    box3.style.backgroundColor = "yellow";
});

box3.addEventListener("mouseleave",()=>{
    box3.style.backgroundColor = "red";
});
