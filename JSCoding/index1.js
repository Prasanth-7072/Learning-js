//! 1.check the given number is even or odd
//let a=prompt()
// function evenorodd(a){
//     if(a%2==0){
//         console.log("The given number is even");
//     }
//     else{
//         console.log('the given number is odd')
//     }
// }
// evenorodd(a)


//! 2.revetse the string of sentence
// let a=" I am Prasanth alone in this fake world";
// let b="",letters="";
// for(let i=0;i<=a.length;i++){
//     if(a[i]!==" "){
//         letters+=a[i];
//     }
//     else{
//         for(let j=letters.length-1;j>=0;j--){
//             b +=letters[j]
//         }
//         b+=" "
//         letters=""
//     }
// }
// for(let j=letters.length-1;j>=0;j--){
//     b+=letters[j]
// }
// console.log(b)



//! 3.check the given number is palindrome or not ?
// let num=12343291;
// let a=num;
// let n=0;
// while(num>0)
// {
//     let d=num%10;
//     n=n*10+d;
//     num=(num-d)/10;
// }
// console.log(a)
// console.log(n)
// if(a==n){
//     console.log("is palindrome")
// }
// else{
//     console.log("not palindrome")
// }


//! 4.Flattern an array
let arr=[5,65,5,[6,5,[4,5,6,[5,5,[4,5,8,6,],5],8],9],40,40,8]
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

//? using inbuilt method
console.log(arr.flat(Infinity))




//! 5.Write a code in JavaScript const array = [ { name: "A", age: 9, cls : "5"}, { name: "B", age: 10, cls : "5"}, { name: "C", age: 9, cls : "5"}, { name: "D", age: 11, cls : "6"}, { name: "E", age: 8, cls : "6"} ] 

//? resultObj = { 5: { 9: ["A", "C"], 10: ["B"] }, 6: { 8: ["E"], 11: ["D"] } }
 
// const array = [ { name: "A", age: 9, cls : "5"}, { name: "B", age: 10, cls : "5"}, { name: "C", age: 9, cls : "5"}, { name: "D", age: 11, cls : "6"}, { name: "E", age: 8, cls : "6"} ] 
// let res={};
// for(i of array){
//     if(!res[i.cls]){
//         res[i.cls]={}
//     }
//     if(!res[i.cls][i.age]){
//         res[i.cls][i.age]=[]
//     }
//     res[i.cls][i.age].push(i.name)
// }
// console.log(res)


//! 6.Write a program to solve two sum problem (Input: [2,7,12,1,2], target:9; Output:[0,1]; Input:[3,4,5,2], target:6; Output:[1,3])
// const Input= [2,7,12,1,2];
// const target=9;
// for(let i=0;i<Input.length;i++){
//     const output=[];
//     for(let j=i+1;j<Input.length;j++){
//         if(Input[i]+Input[j]===target){
//             output.push(Input[i],Input[j]);
//             console.log(output);
//         }
//     }
// }

//! 7. Write a function which will give following output const arr = [123, 456, 789, 123, 456, 123] Expected output - fn(1) = 123 //123 is repeated 3 times fn(2) = 123, 456 //123 is repeated 3 times, 456 is repeated 2 times fn(3) = 123, 456, 789 //123 is repeated 3 times, 456 is repeated 2 times, 789 is repeated 1 time
 
//? const arr = [123, 456, 789, 123, 456, 123]
//? output = {'123':3,'456':2,'789":1}
 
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


//! 8. Write a program to remove duplicate items from array and return them after sorting them
//? Input: [6,2,3,5,4,4,6], Output:[2,3,4,5,6]

// function removeDuplicates(arr){
//     const uArr=[];
//     for(let i=0;i<arr.length;i++){
//         if(!uArr.includes(arr[i])){   //! ---->remove duplicates
//             uArr.push(arr[i])
//         }
//     }
//     for(let i=0;i<uArr.length;i++){
//         for(let j=i+1;j<uArr.length;j++){
//             if(uArr[i]>uArr[j]){
//                 let temp=uArr[i];     //!    --->Sorting the array
//                 uArr[i]=uArr[j];
//                 uArr[j]=temp;
//             }
//         }
//     }
//     return uArr;
// }
// let input=[6,2,3,5,4,4,6]
// console.log(removeDuplicates(input))


//! 9. Sort an Array Without Built-in sort()
function sortAnArray(arr){
    for(let i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]>arr[j]){
                let temp=arr[i];
                arr[i]=arr[j];
                arr[j]=temp;
            }
        }
    }
    return arr;
}
let a=[2,3,2,1,4,3,2,9]
console.log(sortAnArray(a))