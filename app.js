// ---QUE 01---
// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");
// var fullName = firstName + " " + lastName;
// alert("Hello, " + fullName + "! Welcome");

// ---QUE 02---
// var favPhone = prompt("Enter your favorite mobile phone model: ");
// var Length = 0;
// for (var i = 0; favPhone[i] !== undefined; i++) {
//     length++;
// }
// document.write("Your favorite phone is: " + favPhone + "<br>");
// document.write("Length of string: " + length);

// ---QUE 03---
// var word = "Pakistani";
// var index = word.indexOf("n");
// document.write("String: " + word + "<br>");
// document.write("Index of 'n': " + index);

// ---QUE 04---
// var word = "Hello World";
// var index = word.lastIndexOf("l");
// document.write("String: " + word + "<br>");
// document.write("Last index of 'l' : " + index);

// ---QUE 05---
// var word = "Pakistani";
// var char = word.charAt(3);
// document.write("String: " + word + "<br>");
// document.write("Character at index 3: " + char);

// ---QUE 06---
// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");
// var fullName = firstName.concat(" ", lastName);
// alert("Hello " + fullName + "! Welcome");

// ---QUE 07---
// var city = "Hyderabad";
// var newCity = city.replace("Hyder", "Islam");
// document.write("City: " + city + "<br>");
// document.write("After replacement: " + newCity);

// ---QUE 08---
// var message = "Ali and Sami are best friends and they play cricket and football together.";
// var newMessage = message.replace(/and/g, "&");
// document.write("Message: " + message + "<br>");
// document.write("After replacement: " + newMessage);

// ---QUE 09---
// var str = "472";
// var num = Number(str);
// document.write("Value: " + str + "<br>");
// document.write("Type: " + typeof str + "<br><br>");
// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num);

// ---QUE 10---
// var userInput = prompt("Enter something:");
// var upperCaseInput = userInput.toUpperCase();
// document.write("User Input: " + userInput + "<br>");
// document.write("Upper Case: " + upperCaseInput);

// ---QUE 11---
// var userInput = prompt("Enter something:");
// var words = userInput.toLowerCase().split(" ");
// var titleCase = "";

// for (var i = 0; i < words.length; i++) {
//     titleCase += words[i].charAt(0).toUpperCase() + words[i].slice(1) + " ";
// }
// document.write("User Input: " + userInput + "<br>");
// document.write("Title Case: " + titleCase());

// ---QUE 12---
// var num = 35.36;
// var str = num.toString();
// var result = str.replace(".", ""); 
// document.write("Number: " + num + "<br>");
// document.write("Result: " + result);

// ---QUE 13---
// var username = prompt("Enter your username:");
// var isValid = true;

// for (var i = 0; i < username.length; i++) {
//     var charCode = username.charCodeAt(i);

//     if (charCode === 64 || charCode === 46 || charCode === 44 || charCode === 33) {
//         isValid = false;
//         break;
//     }
// }
// if (isValid) {
//     alert("Username is valid: " + username);
// } else {
//     alert("Please enter a valid username without [@ . , !]");
// }

// ---QUE 14---
// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");
// var searchItem = userInput.toLowerCase();
// var found = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i].toLowerCase() === searchItem) {
//         found = true;
//         break;
//     }
// }
// if (found) {
//     alert(userInput + " is available at index " + i + " in our bakery.");
// } else {
//     alert("We are sorry. " + userInput + " is not available in our bakery.");
// }

// ---QUE 15---
// var password = prompt("Enter your password:");    // Sorry miss chatGPT se krwaya hai ye question , hard tha ;()
// var isValid = true;

// if (password.length < 6) {
//     isValid = false;
// }
// var firstCharCode = password.charCodeAt(0);
// if (firstCharCode >= 48 && firstCharCode <= 57) { 
//     isValid = false;
// }
// var hasLetter = false;
// var hasNumber = false;

// for (var i = 0; i < password.length; i++) {
//     var code = password.charCodeAt(i);
//     if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
//         hasLetter = true;
//     } else if (code >= 48 && code <= 57) {
//         hasNumber = true;
//     }
// }
// if (!hasLetter || !hasNumber) {
//     isValid = false;
// }
// if (isValid) {
//     alert("Password is valid!");
// } else {
//     alert("Invalid password! It must:\n- Contain letters and numbers\n- Not start with a number\n- Be at least 6 characters long");
// }

// ---QUE 16---
// var university = "University of Karachi";
// var arr = university.split("");
// document.write("<h3>Array Elements:</h3>");
// for (var i = 0; i < arr.length; i++) {
//     document.write("Element " + i + ": " + arr[i] + "<br>");
// }

// ---QUE 17---
// var userInput = prompt("Enter something:");
// var lastChar = userInput.charAt(userInput.length - 1);
// document.write("Last character: " + lastChar);

// ---QUE 18---
var str = "The quick brown fox jumps over the lazy dog";
var lowerStr = str.toLowerCase();
var words = lowerStr.split(" ");
var count = 0;
for (var i = 0; i < words.length; i++) {
  if (words[i] === "the") {
    count++;
  }
}
document.write(str + "<br/>" + "Number of occurrences of 'the': " + count);