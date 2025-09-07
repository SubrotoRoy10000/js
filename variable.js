var project = 1;
var version_3.10 = 2.0;
var author = "Thinker";
var mony = 1000;
console.log( project);
console.log('version:', version);
console.log('author:', author); 
console.log('mony:', mony);

// bulian
var pass = true;
var fail = false;
console.log(typeof  pass);
console.log("fail:", fail);

// string
var name = "Thinker";
console.log("name:", name);     
console.log(typeof name);

// Number 
var num = 100;
console.log("num:", num);
console.log(typeof num);

// Array
var arr = [1, 2, 3, 4, 5];
console.log("arr:", arr);
console.log(typeof arr);
// Object
var obj = {
    name: "Thinker",
    age: 25,
    city: "New York"
};
console.log("obj:", obj);
console.log(typeof obj);
/*🟢 ১. Variable কি?
Variable হলো ডাটা রাখার একটা নাম দেওয়া বাক্স। যেমনঃ তুমি name = "Subrata" রাখলে, এখন name নামের বাক্সে "Subrata" জমা আছে।

🟢 ২. Variable declare করার ৩টা keyword:
Keyword	ব্যবহার	Scope	Re-assign	Re-declare
var	পুরানো (ES5)	function scoped	✅ হ্যাঁ	✅ হ্যাঁ
let	আধুনিক (ES6)	block scoped	✅ হ্যাঁ	❌ না
const	স্থায়ী মান	block scoped	❌ না	❌ না

🟢 ৩. Variable Declare করার নিয়ম
✅ Syntax:
js
Copy
Edit
let name = "Subrata";
✅ উদাহরণ:
js
Copy
Edit
var x = 10;
let y = 20;
const z = 30;
🟢 ৪. var / let / const এর পার্থক্য
🔸 var:
js
Copy
Edit
var name = "Jibon";
var name = "Subrata"; // আবারও declare করা যায়
console.log(name); // Output: Subrata
🔸 let:
js
Copy
Edit
let age = 20;
// let age = 30; ❌ ভুল, আবার declare করা যাবে না
age = 25; // ✅ update করা যাবে
🔸 const:
js
Copy
Edit
const pi = 3.1416;
// pi = 3.5; ❌ ভুল, মান পরিবর্তন করা যাবে না
🟢 ৫. Variable Naming Rules (নামকরণের নিয়ম)
✅ বৈধ নাম হতে হবে:

ছোট হাত বা বড় হাতের অক্ষর (a-z, A-Z)

সংখ্যা (0-9), কিন্তু নামের শুরুতে সংখ্যা ❌ নয়

$ বা _ দিয়ে শুরু করা যাবে

❌ অবৈধ নাম:

js
Copy
Edit
let 1name = "Wrong";  // শুরুতে সংখ্যা ❌
let var = "Wrong";    // JS keyword ❌
✅ বৈধ নাম:

js
Copy
Edit
let userName = "Subrata";
let $price = 100;
let _temp = 20;
🟢 ৬. Hoisting (var VS let/const)
js
Copy
Edit
console.log(a); // undefined
var a = 5;

console.log(b); // ❌ ReferenceError
let b = 10;
var উপরে উঠে যায় (hoist হয়) কিন্তু undefined থাকে।
let/const আগে access করলে Error দেয়।

🟢 ৭. Block Scope vs Function Scope
🔸 let/const → block scoped:
js
Copy
Edit
{
  let x = 5;
  console.log(x); // 5
}
// console.log(x); ❌ Error
🔸 var → function scoped:
js
Copy
Edit
function test() {
  var x = 10;
}
console.log(x); // ❌ Error, বাইরের scope-এ নাই
🟢 ৮. const দিয়ে object/array ডিফাইন করলে কি মান বদলানো যাবে?
🔹 মান পরিবর্তন ❌
🔹 কিন্তু ভেতরের ভ্যালু ✅ আপডেট করা যাবে

js
Copy
Edit
const person = { name: "Jibon" };
person.name = "Subrata"; // ✅ এটা ঠিক
// person = { name: "Other" }; // ❌ এটা ভুল
🧠 সংক্ষেপে মনে রাখো:
Keyword	Scope	Re-assign	Re-declare	Use for
var	function	✅	✅	পুরানো কোডে
let	block	✅	❌	আধুনিক ও পরিবর্তনযোগ্য মান
const	block	❌	❌	অপরিবর্তনীয় মান (constant)

📘 চাইলে আমি শেখাতে পারি:
Variable দিয়ে problem solving (ছোট ছোট প্রজেক্ট)

Quiz/Practice

Object/Array এর variable handling

তুমি যদি চাও, তাহলে আমি তোমার জন্য ৫টি চর্চার প্রশ্নও বানিয়ে দিতে পারি।

তোমার পরবর্তী চাওয়া কী হবে?

let/const দিয়ে project বানানো?

Practice?

Function/loop শেখা?
*/
