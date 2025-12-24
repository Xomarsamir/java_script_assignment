 
    // function calcuyerars(start,end,exclude){
    //     for (i=start ; i < end;i++ ){
    //         if (i == exclude) {
    //             continue;
    //         }
    //         console.log(i);
    //     }
    // }
    // calcuyerars (1995,2025,2008);
    // function caluc(num1,num2){
    //     return num1 + num2 ; 
    // }
    // let resualt = caluc(10,10);
    // console.log(resualt)

    //  function calc (...numbers){
    //     let resulat = 0;
    //     for(let i = 0;i < numbers.length;i++){
    //         resulat += numbers[i];
    //     }
    //     return ` the resulat is ${resulat}`;
    //  }
    //  console.log (calc(10,20,30,40,50));

    ////////////////////////////


    //  function information (us = "uk", age = "uk", rt = 0, show = "yes", ...sk ){
    //  document.writeln(`<div>`)
    //  document.writeln(`<h1> welcom ${us}</h1>`)
    //  document.writeln(`<p> your age is : ${age}</p>`)
    //  document.writeln(`<p> Hour Rate is : ${rt}</p>`)
    //  if (show == "yes"){
    //      show = "show skills"; 
    //      document.writeln(`<p>${show}</p>`)
    //   if (sk.length > 0){
    //       document.writeln(`<p> ${sk.join(" | ")} </p>`)          
    //   }
    //   else{
    //       document.writeln(`<p> no written skills</p>`);
    //   }
    // }
    // else {
    //     show = "hidden skills";
    //     document.writeln(`<p>${show}</p>`)
    //     }
    //     document.writeln(`</div>`)
    //  }
    //  console.log(information("omar",23,40,"yes"))
///////////////////////////
//   function showdetails(fname,age,bool) {
//     let detailsarr = [];
//     detailsarr.push(fname,age,bool);
//     for (i = 0;i < detailsarr.length;i++){
//         typeof detailsarr[i] === "string" 
//         ? (fname = detailsarr[i])
//          : typeof detailsarr[i] === "number"
//          ? (  age = detailsarr[i])
//          :( bool =  detailsarr[i]);
//     }
//     bool === true ? (bool = "available") : (bool ="not available");
//     console.log (` Hello ${fname},your is ${age}, you are ${bool} for hiring`);
//   }
//    showdetails(true, "omar",12)

//Assignment One
   function sayhello (yname, gender) { 
  gender === "male" ? console.log (`Hello Mr ${yname}`)
  : gender === "female" ? console.log (`Hello Mrs ${yname}`)
  : console.log (`Hello  ${yname}`) ;
   }

   sayhello("omar")   
// other soltion

//    function sayHello(theName, theGender) { 
// if (theGender === "Male") { 
// console.log(`Hello Mr ${theName}`); 
// } else if (theGender === "Female") { 
// console.log(`Hello Mrs ${theName}`); 
// } else { 
// console.log(`Hello ${theName}`); 
// } 
// } 
// // 
//Assignment Two 
// function calculate(firstNum, secondNum, operation) { 
// if (operation === "subtract") { 
// console.log(firstNum - secondNum); 
// } else if (operation === "multiply") { 
// console.log(firstNum * secondNum); 
// } else if (operation === "add" || operation === undefined && secondNum !== undefined) 
// { 
// console.log(firstNum + secondNum); 
// } else { 
// console.log(`Second Number Not Found`); 
// } 
// }
// my solution
function  calc (fnum,snum,op) {
    op === "+" || op === undefined && snum !== undefined ? console.log(`${fnum + snum}`) 
    : op === "*" ? console.log(`${fnum * snum}`) 
   : snum === undefined ? console.log(`second number isn't found`)
  :  console.log(`${fnum - snum}`) ;
}
calc (2,5,'*')

function calcyourAge(age) {
    let ageinmonth = age *12;
    let ageindays = ageinmonth * 30;
    let ageinhour = ageindays * 24;
    let ageinminte = ageinhour * 60;
    if ( age < 10 || age > 100 ) {
        console.log(`your age is out of standars`)
    } 
    else {
        console.log (`your age in years is: ${age}`)
        console.log (`your age in month is :${ageinmonth}`)
        console.log (`your age in days is : ${ageindays}`)
        console.log (`your age in hour is : ${ageinhour}`)
        console.log (`your age in menites is : ${ageinminte}`)

    }
}
calcyourAge (38);
//Assignment Five 
// function createSelectBox(startYear, endYear) { 
// document.write(`<select>`); 
// for (i = startYear; i <= endYear; i++) { 
// document.write(`<option value=${i}>${i}</option>`); 
// } 
// document.write(`</select>`); 
// } 
// createSelectBox(2000, 2021); 


// Assignment Six 
function multiblction(...num) {
    let numbers = 0; 
    let result = 1;
    for (i = 0 ; i < num.length;i++)
    {
        if (typeof num[i] === "string" ){
        continue;
    }
    numbers =  Math.floor (num [i]);;
    result *= numbers;
    // console.log(resualt);
}
return result;
}
console.log(multiblction(1,2,3,"omar","7",4.5,6.3,7.4));

