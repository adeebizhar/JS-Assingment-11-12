console.log("Javascript Connected!");

// Assingment 11 :

// Q1 :
// let firstName = prompt("Type your FirstName :").toUpperCase().trim();
// let lastName = prompt("Type your LastName :").toUpperCase().trim();
// let fullName = firstName + " " + lastName;
// alert("Hello "+ fullName);

// Q2:
// let mobileModel = prompt("Type yoour Favorite mobile phone model");
// console.log(mobileModel);
// document.write("<h1>My Favorite phone is : " + mobileModel + "<br>Lenght of String :" + mobileModel.length+ "</h1>");

// Q3:
// let country = "Pakistani";
// let find = country.indexOf("n");
// document.write("<h1>String :" + country + "<br> Index of 'n': " + find + '</h1>');

// Q4;

// let country = "Hello World";
// let find = country.lastIndexOf("l");
// document.write("<h1>String :" + country + "<br>Last Index of 'n': " + find + '</h1>');

// Q5:

// let country = "Pakistani";
// let find = country.charAt(3);
// document.write("<h1>String :" + country + "<br> Character at index 3: " + find + '</h1>');

// Q6:
// let firstName = prompt("Type your FirstName :").toUpperCase().trim();
// let lastName = prompt("Type your LastName :").toUpperCase().trim();
// let fullName = firstName.concat(" " + lastName);
// alert("Hello "+ fullName);

 // Q7:
// let city = "Hyderabad";
// document.write("<h1>City: " + city + "<br>After replacement: " + city.replace("Hyder","Islam")+ "</h1>");

// Q8:
// let msg = "Ali and Sami are best freinds. They play cicket and football together.";
// let replace = msg.replaceAll("and", "&");
// document.write("<h1>Message: " + msg + "<br>After replacement: " + replace+ "</h1>");


// Q9
// let str = "472";
// let num = 472;
// document.write("<h1>Value: " + str + "<br> Type: " + typeof str + "<br>Value: " + num + "<br> Type: " + typeof num + "</h1>")


// Q10:
// let user = prompt("Type your favorite fruits :");
// let capiTal = user.toUpperCase();
// document.write("<h1>Userinput: "+ user + "<br>Upper Case: " + capiTal+"</h1>" )


// Q11:
//  let user = prompt("Type your favorite program :");
//  let titleCase = user.charAt(0).toUpperCase();
//  let otherWords = user.slice(1).toLowerCase();
//  let merge = titleCase+otherWords;
//  document.write("<h1>Userinput: "+ user + "<br>Title Case: " + merge+"</h1>" )

// Q12:
// let num = 35.36;
// let str = num.toString().replace(".","");
// document.write("<h1>Number: "  + num + "<br> Rsult: " + str + "<h1>")


// Q13:
// let user = prompt("Type your name :");
// let symbol = "@.,!";
// let found = false;

// for (let index = 0; index < user.length; index++) {
    

//     for (let j= 0; j < symbol.length; j++) {
        
        
//         if (user[index] === symbol[j]) {
//         found = true;
//         alert("Please enter a valid username!");
      
//     }

//     }
    
    
// }

// if (!found) {
//     alert(`Hello ${user}`);
// }


// Different code Q13:

// let user = prompt("Type your name :");

// let found = false;

// for (let index = 0; index < user.length; index++) {
    
//     let charCode = user.charCodeAt(index);

//       if (charCode === 33 ||
//           charCode === 44 ||
//           charCode === 46 ||
//           charCode === 64) {
//         found = true;
//         alert("Please enter a valid username!");
      
//     }
    
    
// }

// if (!found) {
//     alert(`Hello ${user}`);
// }

// Q14:
// let bakery = ["cake", "apple pie" , "cookie","chips", "patties"];
// let checkSweets = prompt("What would you like to have for dessert?").toUpperCase().trim();

// let isFound = false;

// for (let i = 0; i < bakery.length; i++) {
    
//     if (bakery[i].toUpperCase().trim()===checkSweets) {
//         alert(`${checkSweets} is available at index ${i} in our bakery`);
//         isFound = true;
//         break;
//     }
    
// }
// if (!isFound) {
//     alert(`We are sorry. ${checkSweets} is not available in our bakery`)
// }

// Q15:
// let password = prompt("Type your valid password :").trim();

// let hasLetter= false;
// let hasNumber = false;

// if ( password.length < 6) {

//     document.write("<h1>Password must be at least 6 character long</h1>");

// } else if (password.charCodeAt(0) >= 48 && password.charCodeAt(0)  <= 57) {

//     document.write("<h1> Password cannot begin with a number</h1>");

// } else {

// for (let i = 0; i < password.length; i++) {

//     let code = password.charCodeAt(i);

//          if (code >= 65 && code <= 90 || code >= 97 && code <= 122 ) {

//     hasLetter = true;

// } else if (code >= 48 && code <= 57 )  {

//     hasNumber = true
// } 

// }

// if (hasLetter && hasNumber) {
//     document.write ("<h1>Valid Password </h1>");
// } else {
//     document.write("<h1>Password must contain both alphabets and numbers</h1>");
// }

   
// }

// Q16:
// let str = "Universty of Karachi";
// let split = str.split("");
// console.log(split);

// document.write("<h1>" + split + " <br></h1>" );
    
// Q17:
// let char = "Pakistan";
// let lastChar = char.charAt(char.length -1);
// console.log(lastChar);
// document.write(`User input : ${char} <br> Last character of input: ${lastChar}`)
    
    
// Q18 :
// let text = "The quick brown fox jumps over the lazy dog is very lazy";
// let word = "the";

// let lowerText = text.toLowerCase();
// let lowerWord = word.toLowerCase();

// let words = lowerText.split(" ");
// let count = 0;

// for (let i = 0; i < words.length; i++) {
    
//     if (words[i] === lowerWord) {
//         count++;
//     }
// }

// document.write(`The word ${ word} appears ${count} time(s)`);   


// Assingment Number 12 :

// Q1:
// let num = +prompt("Type the any decimal number");
// document.write(`<h1>Number: ${ num} <br> Round of value: ${Math.round(num)} <br>
//  Floor vallue: ${Math.floor(num)} <br> Ceil value: ${ Math.ceil(num)}</h1>`)

// Q2:
//  let num = +prompt("Type the any Negative decimal number");
// document.write(`<h1>Number: ${ num} <br> Round of value: ${Math.round(num)} <br>
//  Floor vallue: ${Math.floor(num)} <br> Ceil value: ${ Math.ceil(num)}</h1>`)


// Q3:
// let num = -4;
// let absoLute = Math.abs(num);
// document.write(`The Absolute Value of ${num} is ${absoLute}<br>`)
// let num1 = 5;
// let absoLute1 = Math.abs(num);
// document.write(`The Absolute Value of ${num1} is ${absoLute1} `)

// Q4:
// let dice = Math.floor(Math.random()*6)+1;
// document.write(`<h1>Random dice value: ${dice}</h1>`)


// Q5:
// let toss = Math.floor(Math.random()*2)+1;
// if (toss === 1) {
//     document.write(` <h1>${toss} <br>Random coin value: Heads</h1>`)
// } else {
//    document.write(`<h1>${toss} <br>Random coin value: Tails</h1>`) 
// }

// Q6:
//  let randomNum = Math.floor(Math.random()*100)+1;
//  document.write(`<h1>Random number between 1 and 100: ${randomNum}</h1>`)


// Q7:
//let theWeight = prompt("Tell me your currently Weight");
// console.log(parseInt(theWeight));
// console.log(parseFloat(theWeight));

// document.write(`The weight of user is ${theWeight} kilogram`)


// Q8:

// document.write("<h1> Welcome to the Gaming Wesite:</h1>");

// let user = +prompt("Let's play the game! Guess the number between 1 to 10");
// let num = Math.floor(Math.random()*10)+1;
//  console.log(num);
// if (num === user) {
// document.write("<h1>Congrates! You has won</h1><br>");
    
// } else if (num > user ) {
    
//     document.write("<h1>Oops 😅 your dialed number is too small — the right one is   " + num + "!</h1><br>");

// } else if (num < user) {
    
//      document.write("<h1>Oops 😅 your dialed number is too high — the right one is   " + num + "!</h1><br>");
// } else {
    
//     document.write("<h1> Not a Number </h1><br>");
// }


