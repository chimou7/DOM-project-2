document.addEventListener("DOMContentLoaded", (event) => {
  console.log("DOM fully loaded and parsed");
});

var btn = document.getElementById("change color button");

var root = document.getElementById("root");


btn.addEventListener("click", function () {
    root.innerHTML=""
    var divColor = getRandomHexColor();
    root.textContent = divColor;
    root.style.backgroundColor = divColor;
    root.addEventListener('click',function(e){
      document.root.style.backgroundColor=e.target.textContent;
    })
  
  
});

console.log("first")
function getRandomHexColor() {
  var a = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
  ];
  let randomstring = "#";
  for (let i = 0; i < 6; i++) {
    randomstring += a[Math.floor(Math.random() * a.length)];
  }
  return randomstring; 
}
