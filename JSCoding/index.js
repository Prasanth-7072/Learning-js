//!  1. Write a program to check if a number is even or odd
 
// function checkEvenOrOdd(number) {
//   if (number % 2 === 0) {
//     console.log(number + " is Even");
//   } else {
//     console.log(number + " is Odd");
//   }
// }
// checkEvenOrOdd(10);
// checkEvenOrOdd(7);
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 2. Write a program to find the greatest of 3 numbers using if...else if...else
 
// function findGreatest(a, b, c) {
//   if (a >= b && a >= c) {
//     console.log(a + " is the greatest");
//   } else if (b >= a && b >= c) {
//     console.log(b + " is the greatest");
//   } else {
//     console.log(c + " is the greatest");
//   }
// }
// findGreatest(10, 25, 15);
// findGreatest(50, 40, 50);
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 3. Create a pattern like this using for loop:
 
//? *
//? **
//? ***
//? ****
 
// for (let i = 1; i <= 4; i++) {
//   let stars = '';
//   for (let j = 1; j <= i; j++) {
//     stars += '*';
//   }
//   console.log(stars);
// }
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 4. Print the reverse of a string using a loop.
 
// let input = "hello";
// let reversed = "";
// for (let i = input.length - 1; i >= 0; i--) {
//   reversed += input[i];
// }
// console.log(reversed);
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 5. Write a program to Check whether the number is prime or not?
 
// let inputValue= 7 ;
// let isprime=inputValue==1? false:true;
// for(let i=2;i<inputValue;i++){
//   inputValue%i==0? isprime*=false :isprime*=true;
// };
// console.log(isprime? 'prime':'not prime');
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 6. Write a function to generate the following pattern:
 
//? 1
//? 1 2
//? 1 2 3
//? 1 2 3 4
 
 
// let num = 4;
// for(let i =1;i<=num;i++){
//   let line = "";
//   for(let j=1;j<=i;j++){
//     line += j+" "
//   }
//   console.log(line)
// }
 
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 7. Write a program that checks whether a string is a palindrome (same forward and backward), without using built-in reverse methods.
 
// function isPalindrome(str) {
//   let reversed = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
//   }
//   if (str === reversed) {
//     console.log(`"${str}" is a palindrome.`);
//   } else {
//     console.log(`"${str}" is not a palindrome.`);
//   }
// }
// isPalindrome("madam");
// isPalindrome("hello");
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 8. Generate Fibonacci series up to N numbers using a while loop.
 
// function generateFibonacci(n) {
//   let num1 = 0, num2 = 1, count = 0;
//   while (count < n) {
//     console.log(num1);
//     let next = num1 + num2;
//     num1 = num2;
//     num2 = next;
//     count++;
//   }
// }
 
// generateFibonacci(10);
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 9. Write a function that takes a number and returns:
 
//? "Fizz" if divisible by 3
//? "Buzz" if divisible by 5
//? "FizzBuzz" if divisible by both 3 and 5
//? The number itself otherwise
 
// function fizzBuzz(num) {
//   if (num % 3 === 0 && num % 5 === 0) {
//     return "FizzBuzz";
//   } else if (num % 3 === 0) {
//     return "Fizz";
//   } else if (num % 5 === 0) {
//     return "Buzz";
//   } else {
//     return num;
//   }
// }
 
// console.log(fizzBuzz(3));
// console.log(fizzBuzz(5));
// console.log(fizzBuzz(15));
// console.log(fizzBuzz(7));
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 10. Write a function to count how many times each character appears in a string.
 
//? Input: hello
//? Output: { h: 1, e: 1, l: 2, o: 1 }
 
// let str = "rahul"
// let count=[]
// for(let char of str){
//     if(count[char]){
//         count[char]++
//     }else{
//         count[char]=1
//     }
// }
// console.log(count)
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 11. You have an array of numbers. Return a new array with only the unique elements (no duplicates) using loops and conditionals only.
 
//  let input = [4,5,1,2,2,3,3,3,4,4,4,4]
//   let result = [];
//   for (let i = 0; i < input.length; i++) {
//     let valid = false;
//     for (let j = 0; j < result.length; j++) {
//       if (input[i] === result[j]) {
//         valid = true;
//         break;
//       }
//     }
//     if (!valid) {
//       result[result.length]=input[i]
//     }
//   }
//   console.log(result)
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 12. Create a pyramid pattern of stars for a given number of rows:
 
//?      *
//?     * *
//?    * * *
//?   * * * *
 
// function printPyramid(rows) {
//   for (let i = 1; i <= rows; i++) {
//     let str = "";
//     for (let j = 1; j <= rows - i; j++) {
//       str += " ";
//     }
//     for (let k = 1; k <= i; k++) {
//       str += "* ";
//     }
//     console.log(str);
//   }
// }
// printPyramid(4);
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 13. Write a JavaScript program to find factorial of a number using a for loop.
 
// function findFactorial(num) {
//   let factorial = 1;
//   for (let i = 1; i <= num; i++) {
//     factorial *= i;
//   }
//   return factorial;
// }
// let number = 6;
// console.log("Factorial of", number, "is:", findFactorial(number));
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 14. Write a JavaScript program that checks if two strings are anagrams (e.g., "listen" and "silent").
 
// function areAnagrams(str1, str2) {
//   let s1 = str1.replace(/\s/g, "").toLowerCase();
//   let s2 = str2.replace(/\s/g, "").toLowerCase();
//   if (s1.length !== s2.length) return false;
//   let sortedStr1 = s1.split("").sort().join("");
//   let sortedStr2 = s2.split("").sort().join("");
//   return sortedStr1 === sortedStr2;
// }
// let word1 = "listen";
// let word2 = "silent";
// console.log(`Are "${word1}" and "${word2}" anagrams?`, areAnagrams(word1, word2));
 
 
 
// let str = "silentr", count={};
// let str2 = "lisrent"
 
// if(str.length != str2.length){
//     console.log("not anagram")
// }else{
//     for(let i=0;i<str.length;i++){
//    count[str[i]]= (count[str[i]] || 0)+1
//    count[str2[i]]= (count[str2[i]] || 0)-1
// }
// console.log(count)
//  let dummy=0
// for(let key in count){
//     if(count[key]!=0){
//         dummy++
//     }
// }
// if (dummy !=0){
//         console.log('NA')
//     }else{
//         console.log("A")
//     }
// }
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 15. Reverse the words in a sentence, not characters.
 
//? Input: "hello world from js"
//? Output: "js from world hello"
 
// function reverseWords(sentence) {
//   let words = sentence.split(" ");
//   let reversed = words.reverse();
//   return reversed.join(" ");
// }
 
// let input = "hello world from js";
// let output = reverseWords(input);
// console.log(output);
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 16. Write a js program to find the second highest number in an array.
 
// function findSecondHighest(arr) {
//   if (arr.length < 2) {
//     return "Array needs at least two elements.";
//   }
//   let first = -Infinity;
//   let second = -Infinity;
 
//   for (let num of arr) {
//     if (num > first) {
//       second = first;
//       first = num;
//     } else if (num > second && num < first) {
//       second = num;
//     }
//   }
//   return second === -Infinity ? "No second highest found." : second;
// }
// let numbers = [5, 1, 8, 3, 10, 6];
// console.log("Second Highest:", findSecondHighest(numbers));
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 17. Find Missing Number in a Sequence of numbers from 1 to N
 
// function findMissingNumber(arr) {
//   const n = arr.length + 1;
//   const expectedSum = (n * (n + 1)) / 2;
//   const actualSum = arr.reduce((sum, num) => sum + num, 0);
//   console.log(actualSum)
//   return expectedSum - actualSum;
// }
 
// let numbers = [1, 2, 4, 5];
// console.log("Missing Number:", findMissingNumber(numbers));
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 18. Write a JS program to Check if the given number is Armstrong Number or not
 
// function isArmstrong(num) {
//   const strNum = num.toString();
//   const power = strNum.length;
//   let sum = 0;
//   for (let i = 0; i < power; i++) {
//     sum += Math.pow(parseInt(strNum[i]), power);
//   }
//   return sum === num;
// }
 
// let number = 153;
// console.log(number + " is Armstrong?", isArmstrong(number));
 
//? short code
 
// n1=378,str=''+n1,n2=n1,res=0,len=str.length
// for(let i of str)res+=i**len;
// console.log(res==n2?'armstrong':'not an armstrong')
 
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 19. Sort an Array Without Built-in sort()
 
// function sortArray(arr) {
//   let n = arr.length;
 
//   for (let i = 0; i < n - 1; i++) {
//     for (let j = 0; j < n - i - 1; j++) {
//       if (arr[j] > arr[j + 1]) {
//         let temp = arr[j];
//         arr[j] = arr[j + 1];
//         arr[j + 1] = temp;
//       }
//     }
//   }
 
//   return arr;
// }
 
// let numbers = [5, 2, 8, 3, 1];
// console.log("Sorted array:", sortArray(numbers));
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 20. Find the maximum difference between two numbers in an array in JavaScript?
 
// function maxDifference(arr) {
//   if (arr.length < 2) return 0;
//   let minElement = arr[0];
//   let maxDiff = arr[1] - arr[0];
//   for (let i = 1; i < arr.length; i++) {
//     let currentDiff = arr[i] - minElement;
//     maxDiff = Math.max(maxDiff, currentDiff);
//     minElement = Math.min(minElement, arr[i]);
//   }
//   return maxDiff;
// }
 
// const arr = [2, 3, 10, 6, 4, 8, 1];
// console.log("Maximum difference:", maxDifference(arr));
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 21. Write a program to remove duplicate items from array and return them after sorting them
//? Input: [6,2,3,5,4,4,6], Output:[2,3,4,5,6]
 
// function removeDuplicatesAndSort(arr) {
//   let uniqueArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (!uniqueArr.includes(arr[i])) {
//       uniqueArr.push(arr[i]);
//     }
//   }
//   for (let i = 0; i < uniqueArr.length; i++) {
//     for (let j = i + 1; j < uniqueArr.length; j++) {
//       if (uniqueArr[i] > uniqueArr[j]) {
//         let temp = uniqueArr[i];
//         uniqueArr[i] = uniqueArr[j];
//         uniqueArr[j] = temp;
//       }
//     }
//   }
//   return uniqueArr;
// }
 
// let input = [6, 2, 3, 5, 4, 4, 6];
// console.log(removeDuplicatesAndSort(input));
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 22. Write a program to solve sum of two problem
//?  Input: [2,7,12,1,2], target:9, Output:[0,1]
//?  Input:[3,4,5,2], target:6, Output:[1,3]
 
// function twoSum(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === target) {
//         return [i, j];
//       }
//     }
//   }
//   return [];
// }
// console.log(twoSum([2, 7, 12, 1, 2], 9));
// console.log(twoSum([3, 4, 5, 2], 6));
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 23. Write a program to sort an array
 
// let Arr = [1, 7, 2, 8, 3, 4, 5, 0, 9];
// for (let i = 1; i < Arr.length; i++)
//     for (let j = 0; j < i; j++)
//         if (Arr[i] < Arr[j]) {
//             let x = Arr[i];
//             Arr[i] = Arr[j];
//             Arr[j] = x;
//         }
// console.log(Arr);
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 24. Write a program to reverse the array
 
// let arr = [1, 2, 3, 4, 5];
// let reversed = [];
// for (let i = arr.length - 1; i >= 0; i--) {
//   reversed.push(arr[i]);
// }
// console.log(reversed);
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 25. Write a program to find largest length of a string
 
// let str = "Hello from javascript"
// b = str.split(" ")
// let length = [0].length
// for(let i=0;i<b.length;i++){
//     if(b[i].length>length){
//         length=b[i].length
//     }
// }
// console.log(length)
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 25. you are given a list of n-1 numbers in the range from 1 to n.one number is missing from the list write a program to find the missing number. analyze the time complecity for your program.
 
//? example:[1,2,4,5,6], output:3
 
// function findMissingNumber(arr) {
//   const n = arr.length + 1;
//   const expectedSum = (n * (n + 1)) / 2;
 
//   let actualSum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     actualSum += arr[i];
//   }
 
//   return expectedSum - actualSum;
// }
 
// const numbers = [1, 2, 4, 5, 6];
// console.log(findMissingNumber(numbers));
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 26. Find Frequency(count) in an string
 
// let str = "rahul"
// let res = {};
// for (let i = 0; i < str.length; i++) {
//   if (res[str[i]]) {
//     res[str[i]]++;
//   } else {
//     res[str[i]] = 1;
//   }
// }
// console.log(res)
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 27. Flattern Array
 
//? input = [10, 20, [30, 40], 50, [[60]], 70]
//? output = [10, 20, 30, 40, 50, 60, 70]
 
// function flattenArray(arr) {
//     let result = [];
 
//     for (let i = 0; i < arr.length; i++) {
//         let item = arr[i];
 
//         if (Array.isArray(item)) {
//             let flatItem = flattenArray(item); // recursive call
//             for (let j = 0; j < flatItem.length; j++) {
//                 result.push(flatItem[j]);
//             }
//         } else {
//             result.push(item);
//         }
//     }
//     return result;
// }
// let input = [10, 20, [30, 40], 50, [[60]], 70];
// let output = flattenArray(input);
// console.log(output);
 
 
 
// let arr=[5,65,5,[6,5,[4,5,6,[5,5,[4,5,8,6,],5],8],9],40,40,8]
// let newArr=[]
// function flattern(arr){
//     for(let i=0;i<arr.length;i++){
//         if(Array.isArray(arr[i])){
//             flattern(arr[i]) // Recurssion call
//         }
//         else{
//             newArr.push(arr[i])
//         }
//     }
// }
// flattern(arr)
// console.log(newArr)
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
 
//! 28. Reverse string
 
//? input = "how are you"
//? output = "woh era uoy"
 
// let input = "how are you";
// let output = "";
// let word = "";
// for (let i = 0; i <= input.length; i++) {
//   if (i === input.length || input[i] === ' ') {
//     for (let j = word.length - 1; j >= 0; j--) {
//       output += word[j];
//     }
//     if (i !== input.length) {
//       output += ' ';
//     }
//     word = "";
//   } else {
//     word += input[i];
//   }
// }
// console.log(output);
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
 
//! 29. let arr=[0, 1, 2, 3] expected output should be {0:0, 1:1, 2:2, 3:3}  in js
 
//? input = [0, 1, 2, 3]
//? output = {0:0, 1:1, 2:2, 3:3}
 
// let arr = [0, 1, 2, 3];
// let obj = {};
 
// for (let i = 0; i < arr.length; i++) {
//   obj[arr[i]] = arr[i];
// }
 
// console.log(obj);
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
 
//! 30. Write a function which will give following output const arr = [123, 456, 789, 123, 456, 123] Expected output - fn(1) = 123 //123 is repeated 3 times fn(2) = 123, 456 //123 is repeated 3 times, 456 is repeated 2 times fn(3) = 123, 456, 789 //123 is repeated 3 times, 456 is repeated 2 times, 789 is repeated 1 time
 
//? input = [0, 1, 2, 3]
//? output = {0:0, 1:1, 2:2, 3:3}
 
// const arr = [123, 456, 789, 123, 456, 123] 
// let b={}
// for(let i=0;i<=a.length-1;i++){
//     if(!b[a[i]]){
//         b[a[i]]=1;
//     }
//     else{
//         b[a[i]]+=1;
//     }
// }
// console.log(b)
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
 
//! 31. Palindrome in number, not use any inbuilt method, and not convert string
 
//  let number = 1221;
//  let store = number;
//  lastDigit = 0;
//  while(number>0){
//     lastDigit = lastDigit*10 + number%10;
//     number = Math.floor(number/10);
//  }
// if(lastDigit==store){
//     console.log("palindrome")
// }else{
//     console.log("not palindrome")
// }
 
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 32. Input : "This is the Short Title" Use the javascript to generate the output as : "sihT si eht trohS eltiT"
 
// let str = "This is the Short Title", result = "", word = "";
// for(let i=0; i<str.length;i++){
//     if(str[i] !== " "){
//         word += str[i]
//     }
//     else{
//         for(let j=word.length-1; j>=0; j--){
//             result += word[j]
//         }
//          result += " "
//          word = ""
//     }
// }
// for (let j = word.length - 1; j >= 0; j--) {
//     result += word[j];
// }
// console.log(result)
 
 
// function reverse(str){
//     let result = ""
//     let word = ""
//     for(let i=0; i<=str.length; i++){
//         if(str[i] === " " || i === str.length){
//             for(let j=word.length-1; j>=0; j--){
//                 result += word[j]
//             }
//             result += " "
//             word = ""
//         }else{
//             word += str[i]
//         }
//     }
//     let finalResult = ""
//     for(let i=0; i<result.length-1;i++){
//         finalResult += result[i]
//     }
//     return finalResult
// }
// console.log(reverse("hi how are you"))
 
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 33. How can we change the output as 0,1,2,3,4 after 0,1,2,3,4 seconds without changing var with let?
 
// function print(i) {
//   if (i === 5) return;
//   setTimeout(() => {
//     console.log(i);
//     print(i + 1);
//   }, i*1000);
// }
// print(0);
 
 
//?-------------------------------------------------- END --------------------------------------------------------//
 
//! 34. Write a function sum where: sum(2,3)  //Output=5, sum(2)(3) //Output=5
 
// function sum(a, b) {
//   if (b !== undefined) {
//     return a + b;
//   }
//   return function (c) {
//     return a + c;
//   };
// }
// console.log(sum(2, 3));
// console.log(sum(2)(3));
 
 
 