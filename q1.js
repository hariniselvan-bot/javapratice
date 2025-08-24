// Q1
let el1 = document.getElementsByTagName("p");
console.log("Q1:", el1);

// Q2
let el2 = document.getElementsByClassName("highlight");
console.log("Q2:", el2);

// Q3
let el3 = document.getElementById("main-content");
console.log("Q3:", el3);

// Q4
let el4 = document.querySelector("h1");
console.log("Q4:", el4);

// Q5
let el5 = document.querySelector(".nav-item");
el5.style.backgroundColor = "yellow";
console.log("Q5:", el5);

// Q6
let el6 = document.querySelector("#footer");
console.log("Q6:", el6.textContent);

// Q7
let el7 = document.querySelectorAll(".card");
console.log("Q7:", el7);

// Q8
let el8 = document.querySelectorAll("ul.menu li");
el8.forEach(li => console.log("Q8:", li.textContent));

// Q9
let el9 = document.querySelectorAll(".container div");
el9.forEach(div => div.style.border = "1px solid red");
console.log("Q9:", el9);

// Q10
let el10 = document.querySelector(".box");
console.log("Q10:", el10.parentElement);

// Q11
let el11 = document.querySelector("#content");
console.log("Q11:", el11.parentElement.tagName);

// Q12
let el12 = document.querySelector(".wrapper");
console.log("Q12:", el12.childElementCount);

// Q13
let el13 = document.querySelector(".list");
console.log("Q13:", el13.firstElementChild);

// Q14
let el14 = document.querySelector(".sidebar");
console.log("Q14:", el14.lastElementChild);

// Q15
let el15 = document.querySelector(".parent");
console.log("Q15:", el15.children);

// Q16
let el16 = document.querySelector(".item");
console.log("Q16:", el16.nextElementSibling);

// Q17
console.log("Q17:", el16.previousElementSibling);

// Q18
let el18 = document.querySelector(".menu-item");
console.log("Q18:", el18.nextElementSibling.textContent);

// Q19
let el19 = document.querySelector("#main");
console.log("Q19 First:", el19.firstElementChild.tagName);
console.log("Q19 Last:", el19.lastElementChild.tagName);

// Q20
let el20 = document.querySelectorAll("div.form span");
el20.forEach(span => console.log("Q20:", span.innerText));
