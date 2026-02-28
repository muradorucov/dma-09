// const username = prompt("Who's there?")

// if (username === null) {
//   alert("Canceled")
// }
// else if (username !== "Admin") {
//   alert("I don't know you")
// }
// else {
//   const pass = prompt("Password?");
//   if (pass === null) {
//     alert("Canceled")
//   }
//   else if (pass !== "TheMaster") {
//     alert("Wrong password")
//   }
//   else {
//     alert("Welcome!")
//   }
// }




// let weekDay = prompt("Heftenin gununu reqem ile daxil edin");


// switch (weekDay) {
//   case "1":
//     alert("Bazarertesi")
//     break;
//   case "2":
//     alert("Chershenbe axshami")
//     break;
//   case "3":
//     alert("Chershenbe")
//     break;
//   case "7":
//     alert("Bazar")
//     break;
//   default:
//     alert("Yanlish deyer")
// }

// if (weekDay === "1") {
//   alert("Bazarertesi")
// }
// else if (weekDay === "2") {
//   alert("Chershenbe axshami")
// }
// else if (weekDay === "3") {
//   alert("Chershenbe")
// }
// else if (weekDay === "7") {
//   alert("Bazar")
// }
// else {
//   alert("Yanlish deyer")
// }




// let num = -10;
// if (num > 0) {
//   alert("Musbetdir")
// } else {
//   alert("Menfi ve ya sifirdir")
// }



// let data = null;

// let isLoading = data ? "data var" : "data yoxdur";

// console.log(isLoading);


// let


// num > 0 ? alert("Musbetdir") : num < 0 ? alert("Menfidir") : alert("Sifirdir")
// istifadeciden prompt ile M ve ya F olaraq gender alirsiniz,
// Eger F daxil edibse log-a Female , yox eger M daxil edibse log-a Male, yox eger hec biri deyilse log-a yanlish deyer daxil edirsiniz!




// &&
// ||
// !

// let text = "Lorem";
// console.log(text[text.length - 1]);

// console.log(text.length);



// let nums = prompt("3 eded daxil edin, vergul ile ayirin");//12,13,16

// let list = nums.split(",") //? ["12","13","16"]
// let num1 = list[0];
// let num2 = list[1];
// let num3 = list[2];

//12,13,16
//16,13,12
//13,12,16
//13,16,12
//12,16,13
//16,12,13




// if ((num2 > num1 && num2 < num3) || (num2 < num1 && num2 > num3)) {
//   console.log(num2);
// }
// else if (num1 > num2 && num1 < num3 || num1 < num2 && num1 > num3) {
//   console.log(num1);
// }
// else if (num3 > num1 && num3 < num2 || num3 < num1 && num3 > num2) {
//   console.log(num3);
// }
// else {
//   console.log("Yanlish deyer!");
// }

// let num = 10;
// let num2 = 16;
// let num3 = 14;




// console.log(num < num3 && num > num2);

// console.log();


// if ("Salam" && 0 || 1 && "Hello") {

// }

// console.log(!!!!0);

// for
// while
// for in
// for of



// let cnt = 0;
// let end = 100;

// function customLoop() {
//   if (cnt < end) {
//     cnt++;
//     console.log(cnt);
//     customLoop()
//   }
// }


// customLoop()


// ! while

// let cnt = 0;
// let end = 100;

// // 
// while (cnt < end) {
//   console.log(cnt);
//   cnt++
// }



// let text = "Salam menim Adim Muraddir"

// let i = 0;

// let newText = ""
// while (i < text.length) {
//   if (text[i] !== " ") {
//     newText += text[i]
//   }
//   i++;
// }

// console.log(newText);



// let n = 1;

// console.log(--n);
// console.log(n--);
// console.log(n);



let a = 10; // 1
let b = --a + ++a - --a + a++;
let c = b++ - --b + a-- - --a + b;

console.log(a, b, c);
// 8
// Rena : 10,22,24
// Lamiye : 10,10,28
// NUary : 10,19,22
// Arif: 10,22,21
// Ayten: 10,19, ?
// Mehebbet: 10,20,23
// Elvin: 8,19,21
// Rehman : 8,19,21
// Zaur: 8, 19,21