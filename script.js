let btn = document.querySelector(".btn");
let inp = document.querySelector(".inp");
let res = document.querySelector(".res");
btn.addEventListener("click",()=>{
let input1 = Number(inp.value);
if(input1 === + " "){
res.innerHTML = `Enter Number`;
setTimeout(() => {
  res.innerHTML = "";
}, 1000);
}else{
if (input1 <= 18) {
  res.innerHTML = `🍼 You are not an adult yet.`;
} else if (input1 > 18 && input1 <= 32) {
  res.innerHTML = `🧒 You are in your young adult stage.`;
} else if (input1 > 32 && input1 <= 45) {
  res.innerHTML = `👨‍💼 You are in your midlife — things are getting serious.`;
} else if (input1 > 45 && input1 <= 60) {
  res.innerHTML = `🧓 You are in your mature years — lots of experience!`;
} else if (input1 > 60 && input1 <= 80) {
  res.innerHTML = `🎉 You are in your golden age — enjoy the peace.`;
} else if (input1 > 80) {
  res.innerHTML = `🏆 You are a living legend — full of stories and wisdom.`;
}
}
});



