//1. Sum of first N natural numbers  
// Task: Given N, compute the sum 1+2+...+N.
// Example: N = 5 → 15


// n=5
// sum=0
// i=1
// while(i<=n){
//     sum+=i
//     i++
// }console.log(sum)



//2. Sum of even numbers up to N  
// Task: Given N, sum all even integers from 2 to N.
// Example: N = 6 → 2 + 4 + 6 = 12


// n=6
// i=2
// sum=0
// while(i<=n){
//     if(i%2==0){
//         sum+=i
//     }
//     i++
// } console.log(sum)


// 3.Sum of odd numbers up to N  
// Task: Given N, sum all odd integers from 1 to N.
// Example: N = 7 → 1 + 3 + 5 + 7 = 16

// n=7
// sum=0
// for(i=1;i<=n;i++){
//     if(i%2!=0){
//         sum+=i
//     }
// }console.log(sum)


// 4.Factorial of N  
// Task: Compute N! using a loop. Assume N >= 0.
// Example: N = 5 → 120


// n=5
// f=1
// i=1
// do{
//     f*=i
//     i++
// }
// while(i<=n)
// console.log(f)



//5. Count digits in a positive integer  
// Task: Given a positive integer, count how many digits it has using numeric operations and loops.
// Example: 12345 → 5


// n=12345
// count=0

// for(n;n>0;n=parseInt(n/10)){
//     digit=n%10
//     count++
// }
// console.log(count)




// 6.Sum of digits of a number  
// Task: Given an integer (positive), compute the sum of its digits.
// Example: N = 409 → 4 + 0 + 9 = 13

// n=409
// sum=0
// for(n;n>0;n=parseInt(n/10)){
//     sum+=n%10
// }
// console.log(sum)


// 7.Reverse digits of a number  
// Task: Reverse the digits of a positive integer and output the reversed number.
// Example: N = 1203 → 3021

// n=1203
// rev=0
// while(n>0){
//     digit=n%10
//     rev=rev*10+digit
//     n=parseInt(n/10)
// }console.log(rev)



// 8.Check if a number is a palindrome  
// Task: Using numeric operations and loops, determine whether a positive integer reads the same backward. Output true/false.
// Example: N = 1221 → true

// n=1221
// original=n
// reverse=0
// for(n;n>0;n=parseInt(n/10)){
//     digit=n%10
//     reverse=reverse*10 +digit
// }console.log(original==reverse)


// 9.Find the largest digit in a number  
// Task: Given a positive integer, find the maximum digit (0–9) it contains.
// Example: N = 58249 → 9


// n=58249
// largest=0
// for(n=58249;n>0;n=parseInt(n/10)){
// digit=n%10
// if(digit>largest){
//         largest= digit
//     }

// } console.log(largest)



// 10.Count occurrences of a digit in a number  
// Task: Given a number and a single digit d, count how many times d appears in the number.
// Example: N = 1223122, d = 2 → 4

// n=1223122
//      count=0
//      do{
//       digit=n%10
//      if(digit==2){
//          count++
//      }
//        n=parseInt(n/10)
//      }while(n>0)

//         console.log(count)



// 11.Print multiplication table for N (1 to 10)  
// Task: Given N, output N × 1 through N × 10 (use loop and arithmetic).
// Example: N = 3 → 3, 6, 9, ..., 30

// n=3
// i=1
// while(i<=10){
//     console.log(n*i)
//     i++
// }


// 12.Sum of squares up to N  
// Task: Compute 12+22+...+N2 using a loop.
// Example: N = 3 → 1 + 4 + 9 = 14

// n=3
// i=1
// sum=0
// do{
//     sum+=i*i
//     i++
// }while(i<=n)
//     console.log(sum)



// 13.Check prime number  
// Task: Determine whether N > 1 is prime using loops and if‑else (trial division). Output true/false.
// Example: N = 17 → true


// n=17
// prime=true
// for(i=2;i<n;i++){
//     if(n%2==0){
//         prime=false
//         break
//     }
// }console.log(prime)



// 14. Count prime numbers up to N  
// Task: Using nested loops, count how many primes exist between 2 and N inclusive.
// Example: N = 10 → primes are 2,3,5,7 → 4
// count=0
// for(j=0;j<=10;j++){
//     n=j
// prime=true
// for(i=2;i<n;i++){
//     if(n%2==0){
//         prime=false
//         count++
//         break
//     }
// }
// }console.log(count)



// 15.Find greatest common divisor (GCD) by subtraction loop  
// Task: Given two positive integers a and b, compute GCD using repeated subtraction and loops (no recursion).
// Example: a = 48, b = 18 → 6

// a=48
// b=18
// while(a!=b){
//     if(a>b){
//         a=a-b
//     }else{
//         b=b-a
//     }
// }console.log(a)



// 16.Check Armstrong (narcissistic) number  
// Task: For a positive integer, check if the sum of each digit raised to the power of the number of digits equals the number. Use loops and if‑else.
// Example: 153 → 1^3 + 5^3 + 3^3 = 153 → true


// n=153
// temp=n
// count=0
// while(temp>0){
//     count++
//     temp=parseInt(temp/10)
// }
// temp=n
// sum=0
// while(temp>0){
//     r=temp%10
//     sum=sum+r**count
//     temp=parseInt(temp/10)
// }if(sum==n){
//     console.log("Armstrong number")
// }else{
//     console.log("Not a Armstrong number")
// }







// 17.Find first N Fibonacci numbers (numeric only)  
// Task: Generate the first N Fibonacci numbers using loops and numeric operations (no arrays required beyond printing sequentially).
// Example: N = 5 → 0, 1, 1, 2, 3

// a=0
// b=1
// console.log(a)
// console.log(b)  
// for(i=0;i<3;i++){  
//     c=a+b
//     console.log(c)
//     a=b
//     b=c
// }



// 18.Sum of numbers divisible by 3 or 5 up to N  
// Task: Sum all integers <= N that are divisible by 3 or 5 (use % operator and if‑else).
// Example: N = 10 → 3 + 5 + 6 + 9 + 10 = 33

// n=10
// sum=0
// for(i=1;i<=10;i++){
//     if(i%3==0 || i%5==0){
//         console.log(i)
//         sum+=i
//     }
//     }
//     console.log("sum=",sum)



// 19.Find smallest divisor greater than 1  
// Task: Given N > 1, find the smallest integer d > 1 that divides N. If none (prime), return N.
// Example: N = 91 → 7

// n=91
// i=2
// while(i<=n){
//     if(n%i==0){
//         console.log(i)
//         break
//     }
//     i++
// }


// 20.Separate sum of even and odd digits  
// Task: For a positive integer, compute two values: sum of even digits and sum of odd digits.
// Example: N = 48275 → even sum 4+8+2 = 14, odd sum 7+5 = 12

// n = 48275;
//  evenSum = 0;
//  oddSum = 0;

// for (n; n > 0; n = parseInt(n / 10)) {
//     digit = n % 10;

//     if (digit % 2 === 0) {
//         evenSum += digit
//     } else {
//         oddSum += digit
//     }
// }

// console.log("Even sum:", evenSum)
// console.log("Odd sum:", oddSum)






























