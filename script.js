
// // My Task
// console.log("My Task");

// console.log(a.toUpperCase(a.charAt(0)));

// var userInput ="Google"

// console.log(userInput.split("").reverse().join(""));


// var num = 9941397323;

// // num = String(num).split("").reverse().join("");
// // num =String(num)

// console.log(Number(String(num).split("").reverse().join("")));

// loop


// for ( i= 0; i <= 10; i++) {
//     if (i % 2 === 1) {
//         console.log(i);
//     }
    
// }


// var word = "Good morning, Syed Suhel!."

// var vowels = "aeiou"

// var count=0;
// for (i = 0; i < word.length; i++) {
    // count++;
    // both are same
    // count = count + 1;
    // console.log(word[i]);

// If Else
    // if ("a"===word[i]) {
    //     console.log(word[i]);
    //     count++;
    // }else if ("e"===word[i]) {
    //     console.log(word[i]);
    //     count++;
    // }else if ("i"===word[i]) {
    //     console.log(word[i]);
    //     count++;
    // }else if ("o"===word[i]) {
    //     console.log(word[i]);
    //     count++;
    // }else if ("u"===word[i]) {
    //     console.log(word[i]);
    //     count++;
    // }
// if
    // if ("a"===word[i]||"e"===word[i]||"i"===word[i]||"o"===word[i]||"u"===word[i]) {
    //     count++
    // }
// .include()
// if (vowels.includes(word[i])) {
    // console.log(word[i]);
    // count++

// }
// }

// console.log(count);

// guvi codekata

// var userInput= [0,9]
// count=0
// for ( i = 0; i < userInput.length; i++) {

//     if(userInput[i]%2===1){
//         console.log("odd");
//       }
// }

// find odd or even

// var userInput=['0 9'];

// var arr = userInput[0].split(" ");

// var N= Number(arr[0])
// var M= Number(arr[1])
// var sum=N+M
// if (sum%2===0) {
//     console.log("even");
    
// } else {
//     console.log("odd");
// }

// if pslindrome print yes or else no

// var userInput =['suhel']
// var s = userInput[0]
// console.log(userInput[0].split("").reverse().join(""));

// if (s===userInput[0].split("").reverse().join("")) {
//     console.log("'yes' if it is a palindrome");
// } else {
//     console.log("'no' if it is not a palindrome");
// }

// Found Vowels print yes or else No

// var userInput=['united']
// var vowels = userInput[0].split("")
// var found= "no" 
// for(i=0; i<=vowels.length;i++){
    
//     if("a"===vowels[i]||"e"===vowels[i]||"i"===vowels[i]||"o"===vowels[i]||"u"===vowels[i]){
//         found="yes"
//     }   
// }
// console.log(found);

// in between numbers

// var userInput=[ '4', '5 6' ]
// var N=Number(userInput[0])
// var arr =userInput[1].split(" ")
// var L =Number(arr[0])
// var R =Number(arr[1])
// console.log(N,arr,L,R);
// if (N>L&&N<R) {
//     console.log("yes");
// } else {
//     console.log("no");
// }

// ----------------------------------------
// prime and composite Number

// var userInput=['99']

// var N=Number(userInput[0])
// var number=true

// for (i = 2;i <= N;i++) {
//     if (N%i===0) {
//         console.log(i);
        
//         number=false
//         break
//     }
// }
// console.log(number);

// if (number) {
//     console.log("yes");
    
// } else {
//     console.log("no");
    
// }

// ---------------------------------
// perfect square

// var userInput=['1 2']
// var arr=userInput[0].split(" ")
// var N=Number(arr[0])
// var M=Number(arr[1])
// var product=N*M
// var isSquare=false

// for (i = 0; i<=product; i++) {
//     if (i*i===product) {
//         isSquare=true
//         break
//     }
// }
// if(isSquare){
//     console.log("yes")
// }else{
//     console.log("no")
// }

// -------------------------------
// GCD
// var userInput=['10 5']
// var arr=userInput[0].split(" ")
// var N=Number(arr[0])
// var M=Number(arr[1])

// if (N===0 || M===0) {
//     console.log(-1);
    
// } else {
    
//     var gcd = 1
    
//     for (i = 0; i <= N; i++) {    
//         if (N%i===0 &&M%i===0) {
//             gcd=i

//         }
//     }
//     console.log(gcd);
// }

// --------------------------------
// kabali clan

// var userInput = ["11 99"];
// var arr=userInput[0].split(" ");
// var kabali=Number(arr[0]);
// var oppenent=Number(arr[1]);

// not for use---------------
// for (i=0; i<userInput.length; i++){
//     var arr = userInput[i].split(" ");
//     var kabali=Number(arr[0]);
//     var oppenent=Number(arr[1]);
//     var different= oppenent-kabali;
//     console.log(different);
// }
// not for use---------------

// if (kabali<oppenent) {
//     different= oppenent-kabali;
// } else {
//     different= kabali-oppenent;
// }
// console.log(different)
// ---------------------------

// Find Minimum Among Ten Numbers

// var userInput=['1 1 1 1 1 1 1 1 1 1']

// var arr=userInput[0].split(" ")
// var min=Number(arr[0])


// for (i = 0; i<arr.length; i++) {
//     var num=Number(arr[i])
//     // console.log(num);
    
//     if (num<min) {
//         min=num
//         console.log(min);
        
//     }
// }
// console.log(min);

// ----------------------------------

// Number Exist check

// var userInput=[ '4 5', '0 2 3 3' ]

// var arr1=userInput[0].split(" ")
// var arr2=userInput[1].split(" ")
// var N=Number(arr1[0])
// var K=Number(arr1[1])
// var found=false
// for (i = 0; i <N; i++) {
//     if(Number(arr2[i])===K){
//         found=true;
//         break;
//     }
// }
// if (found) {
//     console.log("yes");
    
// } else {
//     console.log("no");
    
// }

// ------------------------------

// Count Element Occurrences

// var userInput=[ '6 1', '1 1 3 5 7 8' ]
// var arr1=userInput[0].split(" ")
// var arr2=userInput[1].split(" ")
// var N=Number(arr1[0])
// var K=Number(arr1[1])

// var count=0
// for (let i = 0; i < N; i++) {
//     if (Number(arr2[i])===K) {
//         console.log(Number(arr2[i]));
        
//         count++

//     }
// }
// if (count>0) {
//     console.log(count);
// } else {
//     console.log(-1);
// }

// ----------------------------

// Sum of First K Natural Numbers

// var userInput=[ '20' ]

// var K=Number(userInput[0])
// var sum=0
// for (i = 0; i <=K; i++) {
//     sum=sum+i
// }
// console.log(sum);

// -----------------------------

// Bitwise AND of Array Elements

// var userInput=[ '2', '2 4' ]
// var N=Number(userInput[0])
// var arr=userInput[1].split(" ")
// var result=Number(arr[0])

// for ( i =0; i <N; i++) {
//     result=result&Number(arr[i])
    
// }
// console.log(result);
// -----------------------------

// Bitwise OR of Array Elements


// var N=Number(userInput[0])
// var arr=userInput[1].split(" ")
// var result=Number(arr[0])

// for ( i =0; i <N; i++) {
//     result=result||Number(arr[i])
    
// }
// console.log(result);

// Bitwise NOT of Array Elements

// var N = Number(userInput[0]);
// console.log(~N);
// --------------------------------------

//Triangle Inequality Theorem

// var userInput=[ '2 2 3' ]

// var arr=userInput[0].split(" ")
// var A=Number(arr[0])
// var B=Number(arr[1])
// var C=Number(arr[2])
 
// if (A+B>C && B+C>A && A+C>B) {
//     console.log("yes");
    
// } else {
//     console.log("no");
    
// }
// ---------------------

// Scalene Triangle Check

// var userInput=[ '2 5 6' ]

// var arr=userInput[0].split(" ")
// var A=Number(arr[0])
// var B=Number(arr[1])
// var C=Number(arr[2])

// if (A+B>C && B+C>A && A+C>B) {
//         if (A!==B && B!==C && C!==A) {
//             console.log("yes");
//         }else{
//             console.log("no");
//         }
        
//     } else {
//         console.log("no");
        
//     }
// -----------------------------------------

// Rock Paper Scissors Winner

// var userInput=['S R']
// var arr=userInput[0].split(" ")
// var A=arr[0]
// var B=arr[1]

// if (A===B) {
//     console.log("D");
    
// } else if ((A==="R"&&B==="S")||(A==="S"&&B==="P")||(A==="P"&&B==="R")) {
//     console.log(A);
    
// } else {
//     console.log(B);
    
// }
// ----------------------------------------------------

// ComputeA^B

// var userInput=['3 5']

// var arr=userInput[0].split(" ")
// var A=arr[0]
// var B=arr[1]
// count=1
// for (i = 0; i < B; i++) {
//     count*=A    
// }
// console.log(count);
// --------------------------------------------------

// Find Min and Max Indices
// var userInput=[ '5', '4 2 3 4 5' ]

// var arr=userInput[1].split(" ")
// var min=Number(arr[0])
// var max=Number(arr[0])
// var mixIndex=1
// var maxIndex=1


// for (i = 0; i<arr.length; i++) {
//     var num=Number(arr[i])

    
//     if (num<min) {
//         min=num
//         mixIndex=i+1
//     }
//     if (num>max) {
//         max=num
//         maxIndex=i+1
//     }
// }
// console.log(mixIndex+" "+maxIndex);
// -------------------------------------------

// Check Divisibility by 7
// var userInput=['343']
// var N=Number(userInput[0].split(" "));

  
//   if((N%7)==0){
//       console.log("yes");
//   }else{
//       console.log("no");
//   }
// ------------------------------------------------
// Odd Digits in a Number
// var userInput=['21368']

// var N=userInput[0].split("")
// var result=""
// var found=false

// for (i = 0; i < N.length; i++) {
    
//     if (Number(N[i])%2==1) {
//         found=true
//         result+=N[i]+" "
//     }
// }
// if (found) {
//     console.log(result.trim());
    
// } else {
//     console.log(-1);
    
// }
// -----------------------------------

// Reverse Integer Sequence
// var userInput=['10']
// var N=Number(userInput[0])
// for(i=N;i>=1;i--){
//     console.log(i)
// }
// ------------------------------------

// Reverse a Number
// var N=userInput[0].split('').reverse().join("")

// var userInput=['260']
// var N=Number(userInput[0])
// // for(i=N;i>=1;i--){
// //         console.log(i)
// //         break
// //     }
// for ( i =0; i < N; i++) {
// console.log(N);
// }

// console.log(N);
// var userInput=['260']
// var N = userInput[0]
// console.log(N);

// var result = "";

// for (var i = N.length - 1; i >= 0; i--) {
//     result += N[i];
// }

// console.log(result);


var userInput=['9941397323']
var input=userInput[0]
var outPut=0
while (input>0) {

   var rm=input%10
    outPut=outPut*10+rm
    input=parseInt(input/10)

}
console.log(outPut);
