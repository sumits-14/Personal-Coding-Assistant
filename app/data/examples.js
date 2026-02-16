export const samplePrompts = [
     "Create a function that reverses a string",
     "Implement a todo list component in react",
     "Write a python script to download files from URL",
     "Create a REST api endpoint for user Authentication"
];

export const sampleCode = `// Sample: Fibonacci function
function fibonacci(n) { 
     if(n<=1) return n

     return fibonacci(n-1) + fibonacci(n-2);
}`;

export const sampleBuggyCode = `function calculateTotal(items){
     let total = 0;
     for(let i = 0; i <= items.length; i++){
          total += items[i].price;
     }
          return total;
}`;


export const languages = [
     'JavaScript',
     "Python",
     "Java",
     "C++",
     "TypeScript",
     "PHP",
     "ruby",
     "Go",
     "Rust",
     "Swift",
]


