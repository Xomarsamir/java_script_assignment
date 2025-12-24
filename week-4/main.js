//chellange elzero string method
let a = "Elzero Web School";
console.log(a.charAt(2).toUpperCase() + a.slice(3,6) );
let h = a .charAt(a.indexOf("h")) ;
console.log (h.toUpperCase().repeat(8));
console.log (a.substr(0,6).split(""));
let part_one = a.slice(a.indexOf("E"),a.indexOf(" "));
let sc = a.slice(a.indexOf("S"),a.lastIndexOf("l")+1);
let part_two = a.substr(a.indexOf("S"),sc.length);
console.log(`${part_one} ${part_two}`);
// console.log(a.charAt(2).toUpperCase() + a.slice(3, 6));
// console.log(a[13].toUpperCase().repeat(8));
// console.log(a.split(" ", 1));
// console.log(`${a.substr(0, 6)} ${a.substr(11, 6)}`);
// console.log(a[0].toLowerCase() + a.slice(1).toUpperCase());
