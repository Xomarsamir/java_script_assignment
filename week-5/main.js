let country = "eygpt";
let price = 100 ;
let discont = false;
let discontAmont = 10;
let student = true;
// if nested condtion
if(discont==true){
    price -= discontAmont;

}
else if (student== true )
{
    price -= 10;
    
    if (country == "eygpt"){
        price-=10;
    }
}
console.log(price)

let username = "mona";
let gender = "female";
// ternary condition
console.log (` hello ${gender === "female"? "mrs":"mr"} ${username}`);
//chellange if 
let A = 10 ;
console.log(
    A < 10 ? 10 :
    A <= 40 ? "10 to 40" :
    A > 40 ? ">40" :
    "unknown"
)


// assignmint one

let num = 9 ;
console.log (
    num < 10 ? `00${num}`:
    num > 10 && num < 100 ? `0 ${num}`:
    num >= 100 ? `${num}`: "unk");
    
    // assignmint two
    
    let num1 = 9; 
    let str = "9"; 
    let str2 = "20"; 
 if (num1 == str){
    console.log(`${num1} is same value of ${str}`);
 }
 if (num1 != typeof(str)){
    console.log(`${num1} is a deferent data type of ${str}`);
}
else {console.log(false)}

// if (num1 == str && typeof num1 != typeof str) { 
//   console.log(`"${num1} Is The Same Value As ${str} But Not The Same Type"`); 
// } else console.log("False"); 
if (num1 !== str2 ){
    console.log(`${num1} is not equal of ${str2} and not same data type`)
}
else {console.log(false)}

if (typeof(str) == typeof(str2) && str != str2 )
    {
        console.log(`${str} is same typof ${str2} but not equal of value` )
    }
    else {console.log(false)}

    // assignmint three

//     let num_1 = 10; 
// let num_2 = 30; 
// let num_3 = "30"; 