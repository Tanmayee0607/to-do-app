const input = document.querySelector("#taskInput");
const addBtn= document.querySelector("#addBtn");
const list= document.querySelector("#taskList");
const quote = document.querySelector("#quote");
const name = document.querySelector("#name");

const quotes = [
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Dream it. Wish it. Do it."
];
addBtn.addEventListener("click",function(){
  const taskText=input.value;
const newItem=document.createElement("li");
newItem.innerHTML = taskText+'<span class="delete">x</span>'
newItem.addEventListener("click", function() {
    newItem.classList.toggle("done");
  });
  const deleteBtn=newItem.querySelector(".delete");
  deleteBtn.addEventListener("click",function(e){
    e.stopPropagation();
    newItem.remove();
    });
list.appendChild(newItem);
input.value="";
});
quote.textContent = quotes[Math.floor(Math.random() * quotes.length)];
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
"""it is a very important change in this file"""

