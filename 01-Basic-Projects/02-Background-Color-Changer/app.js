let btn = document.querySelector("button");

btn.addEventListener("click", function() {
  let h1 = document.querySelector("#mainHeading");
  let randomColor = getRandomColor();
  let p = document.querySelector("p");
  p.innerText = randomColor;
  let body = document.querySelector("body");
  body.style.backgroundColor = randomColor;
  console.log("Color Updated");
});

function getRandomColor() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    let color = `rgb(${red}, ${green}, ${blue})`;
      return color;
}
