
    // let product = ["keybord","mouse","monitor","pad","pen"];
    // let colors = ["red","green","black"];
    // let models = ["2020","2021"];
    //   // nested loop
    // for (let i = 0 ; i < product.length;i++)
    // {
    //     console.log( "product type : " );
    //     console.log (product[i]);
    //     console.log("colors type :")
    //     for(let j = 0; j < colors.length; j++ )
    //     {
    //     console.log(colors[j])
    //     }
    //     console.log("models :")
    //     for(let k = 0; k < models.length;k++)
    //     {
    //         console.log(models[k])
    //     }
        //}
        ///////
        
    let product = ["keybord","mouse","monitor","pad","pen"];
    let models = [];
      let color = ["red","green","black"];
      // for (let i = 0 ; i < product.length;i++)
      //     {
      //         if (typeof product[i] === "number"){
        //             continue;
    //         } 
    //         console.log(product[i]);
    //     }
    mainLoop: for(let i =0; i < product.length ; i++){
        console.log (product[i]);
       nestedLoop: for(let k = 0; k < color.length;k++)
        {
            if (color [k] === "green") {
                break nestedLoop;
            }
            console.log(`- ${color[k]}`);
        }
    }


    // ####### 53 lesson
    // let products = ["keybord","mouse","monitor","pad","pen"];
    // let colors = ["red","green","black"];
    // let showCount = 5;
    // document.writeln(`<div><h1> show ${showCount} products </h1></div>`)
    // for (let i =0 ; i < showCount;i++)
    // {
    //     document.writeln(`<div>`)
    //     document.writeln(`<h3> [${i+1}] ${products [i]}</h3>`)
    //     for(let j = 0;j<colors.length;j++){
    //         document.writeln(`<p> -${colors[j]}</p>`)
    //     }
    //    document.writeln(`${colors.join(" | ")}`)
        
    //     document.writeln(`</div>`)
    // }
    // asignment one


//     let start = 10; 
// let end = 100; 
// let exclude = 40;
// for (let i = start ; i < end;i+=start)
//     {
//         if(i== exclude) continue;
//         console.log(i);
//     } 

    // Assignment Two 


// let start = 10; 
// let end = 0; 
// let stopp = 3; 


// for (i = start; i >= stopp; i--) { 
// // console.log(i) 
// if (i < start) { 
// console.log(`0${i}`); 
// } else { 
// console.log(i) 
// } 
// }


// Assignment Three 
// let start = 1; 
// let end = 6; 
// let breaker = 2;
// for(i= start; i <= end ; i++){
//     // console.log(`${i} -- ${breaker}  -- ${breaker*breaker}`) دا حلي انا للاسف
//     console.log(i)
//     for(j = breaker; j < end; j+=breaker){
//         console.log(`-- ${j}`) //دا حل تاني اناه شوفته ديناميك اكتر 
//     }
// }

// Output 1  -- 2  -- 4 2  -- 2  -- 4 3  -- 2  -- 4 4  -- 2  -- 4 5  -- 2  -- 4  6    -- 2 -- 4

// Assignment Four 
let index = 10; 
let jump = 2; 
let end = 0; 

i = index; 
for (;;) { 
console.log(index); 
index -= jump; 
if(index === jump) { 
break; 
} 
} 
//my solution
// for (i=index; i >= end; i-=jump)
// {
//     if (i < jump*jump) break;
//     console.log(`${i};`);
// }


// Output 10; 8; 6; 4; 


 /// Assignment Five 
let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"]; 
let letter = "a"; 
let newArray = []; 
// Output 
// "1 => Sayed" 
// "2 => Eman" 
// "3 => Mahmoud" 
// "4 => Osama" 
// "5 => Sameh" 
// my solution
for (i = 0 ; i < friends.length;i++){
    if (friends[i][0] !== letter.toUpperCase()){
        newArray.push(friends[i]);
    }
}
for(j=0;j<newArray.length;j++){
    console.log(`"${j+1} => ${newArray[j]}`)
}
     /// Assignment Six 
// let start = 0; 
// let swappedName = "elZerO"; 
// let changeChar = []; 
// Output 
//("ELzERo");
// ############## solution
// for (i = start;i < swappedName.length;i++){
//     if(swappedName[i] == swappedName[i].toLowerCase()) {
//        changeChar.push(swappedName[i].toUpperCase());
//     }
//     else{
//         changeChar.push(swappedName[i].toLowerCase());
//     }
// }
// console.log(changeChar.join("")) //  elZerO
 
 // Assignment Seven 
let start = 0; 
let mix = [1, 2, 3, "A", "B", "C", 4]; 
let numArray = []; 
for(i= start; i < mix.length; i++)
{
    if (typeof mix[i] === "string" || mix[i] == mix[start]){
        continue;
    }
    console.log(mix[i]);
}
// Output 2; 3; 4; 

// loop chalenge solution 

// my solution 
let myadmins = ["ahmed","osama","stop","sayd","samera"]
let employes = ["amgad","sameh","ameer","omar","othman","amany","samia","anwar", "omri"]
document.writeln(`<h1>We Have ${myadmins.length} Admins</h1>`)
for (i=0;i<myadmins.length;i++){
    document.writeln(`<div>`)
    document.writeln(`<h3>- ${i+1} ${myadmins[i]}</h3>`)
    for(j=0;j<employes.length;j++){
        if(myadmins[i][0] == employes[j][0]){
            document.writeln(`<h4> ${employes[j]}</h4>`)
          
        }
        document.writeln(`</div>`);
    }
}
// other solution 
adminsNum = []; 
 
for (i = 0; i < myAdmins.length; i++) { 
  if (myAdmins[i] === "Stop") { 
    break; 
  } 
  adminsNum.push(myAdmins[i]); 
} 
document.write(`<div>We Have ${adminsNum.length} Admins</div>`); 
 
document.write(`<hr>`); 
 
for (i = 0; i < myAdmins.length; i++) { 
  document.write(`<div>`); 
  if (myAdmins[i] === "Stop") { 
    break; 
  } 
  document.write(`The Admin For Team ${i + 1} Is ${adminsNum[i]}`); 
  document.write(`<p>Team Members</p>`); 
  let k = 0; 
  for (j = 0; j < myEmployees.length; j++) { 
    if (myEmployees[j][0] === adminsNum[i][0]) { 
      k++; 
      document.write(`<p> ${k} - ${myEmployees[j]}</p>`); 
    } 
  } 
  document.write(`</div>`); 
  document.write(`<hr>`); 
}
  let myAdmins = ["ahmed","osama","stop","sayd","samera"]
// let myEmployees = ["amgad","sameh","ameer","omar","othman","amany","samia","anwar", "omri"]
// adminsNum = [];
// document.writeln(`<h1>We Have ${myadmins.length} Admins</h1>`)
// for (i=0;i<myadmins.length;i++){
//     document.writeln(`<div>`)
//     document.writeln(`<h3>- ${i+1} ${myadmins[i]}</h3>`)
//     for(j=0;j<employes.length;j++){
//         if(myadmins[i][0] == employes[j][0]){
//             document.writeln(`<h4> ${employes[j]}</h4>`)

//         }
//     }
//     document.writeln(`</div>`)
// }
// let admnis=[];
// for(i= 0;i<myadmins.length;i++){
//     if (myadmins[i]== "stop"){
    //         continue;
    //     }
    //     admnis.push(myadmins[i])
    // }
    // console.log(admnis)  