let freinds = ["omar","samer","abade","abdo"];
 freinds[freinds.length] ="hasnin";
 console.log(freinds);
 // unshift method adding element at first to array
 freinds.unshift("morad");
 console.log(freinds);
 // push add element at the end array
 freinds.push("abdo");
 console.log(freinds);
 // pop remove las t element from array
 freinds.pop();
 console.log(freinds)
 
 // shift remove first element from array
freinds.shift();
console.log(freinds)

 //التحكم في طول المصفوفه من خلال .length   
 freinds.length = 2;
 console.log(freinds);
 // use include mehtod for retun true or false fom array
 console.log(freinds.includes("omar")); //true
 console.log(freinds.includes("marim")); //false
 let fname = freinds.indexOf("omar")===-1 ? "not found" : "found";
 console.log(fname)
 let numbers = [1,2,3,4,5,6];
 numbers.splice(1,2 , 5,6);
 console.log(numbers);
 //let reversednumber = numbers.reverse().slice(1,4);
 //console.log(reversednumber); //  الريفرس بيرجع مصفوفه جديه مش بيديك نسخه فقط
 let concatarray = freinds.concat(numbers,"all array in one" , [1,2]);
 console .log(concatarray);
 let my = ["Ahmed","mazero","Elham","osama","Gamal","ameer"];
  console.log(my.slice(0,4).reverse());
  console.log(my.slice(1,3).reverse());
  console.log(my[2].slice(0,2)+ my[1].slice(2,6));
  let myFriends = ["Ahmed", "Elham", "Osama", "Gamal"]; 
let num = 3; 
// console.log(myFriends.slice(myFriends[num].length - myFriends[num].length, num)); // 
 
// Method 2 
console.log(myFriends[3].length);
myFriends.splice((-1) , 2); 
console.log(myFriends); // ["Ahmed", "Elham", "Osama"] 

let arrOne = ["C", "D", "X"]; 
let arrTwo = ["A", "B", "Z"]; 
let finalArr = []; 

console .log(finalArr.concat(arrOne,arrTwo).sort().reverse().slice(0,3));


let website = "Go"; 
let words = [`${website}ogle`, "Facebook", ["Elzero", "Web", "School"]]; 
console.log(words[website.length][5-5].slice(website.length).toUpperCase());


let needle = "JS"; 
let haystack = ["PHP", "JS", "Python"]; 
console.log(haystack.includes(needle)?"found":"not found");
if (haystack[1].length === needle.length) { 
console.log("Found"); 
} else { 
console.log("Not Found")}; 

console.log(haystack.indexOf("JS"))


let arr1 = ["A", "C", "X"]; 
let arr2= ["D", "E", "F","Y"]; 
let finalarr = []; 
console.log(finalarr.concat(arr1,arr2).sort().slice(arr2.length).join("").toLocaleLowerCase());
 for (let i = 0 ; i < 10 ; i++)

    {
        console.log(i);
    }