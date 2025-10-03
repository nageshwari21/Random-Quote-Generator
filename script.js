const quotes = [
  "The best way to get started is to quit talking and begin doing.",
  "Don’t let yesterday take up too much of today.",
  "It’s not whether you get knocked down, it’s whether you get up.",
  "If you are working on something exciting, it will keep you motivated.",
  "Success is not in what you have, but who you are."
];

const quoteElement=document.getElementById("quote");
const btn=document.getElementById("generateBtn");
btn.addEventListener("click",display);
 function display(){
  const randomIndex=Math.floor(Math.random()*quotes.length);
  quoteElement.textContent=quotes[randomIndex];
 }