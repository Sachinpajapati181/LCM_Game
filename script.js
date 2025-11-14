function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}


function getRandomColor() {
  const colors = ['#ffadad','#ffd6a5','#fdffb6','#caffbf','#9bf6ff','#a0c4ff','#bdb2ff','#ffc6ff'];
  return colors[Math.floor(Math.random() * colors.length)];
}

function generateQuestion() {
  
  document.body.style.background = getRandomColor();

  let n1 = Math.floor(Math.random() * 10) + 2;
  let n2 = Math.floor(Math.random() * 10) + 2;

  document.getElementById("num1").textContent = n1;
  document.getElementById("num2").textContent = n2;

  let answer = lcm(n1, n2);
  let wrong1 = answer + (Math.floor(Math.random() * 5) + 1);
  let wrong2 = answer - (Math.floor(Math.random() * 3) + 1);
  if (wrong2 <= 0) wrong2 = answer + 2;

  let options = [answer, wrong1, wrong2];
  options = options.sort(() => Math.random() - 0.5);

  document.getElementById("opt1").textContent = options[0];
  document.getElementById("opt2").textContent = options[1];
  document.getElementById("opt3").textContent = options[2];

  document.getElementById("result").textContent = "";

  document.querySelectorAll(".option-btn").forEach(btn => {
    btn.onclick = function() {
      if (parseInt(this.textContent) === answer) {
        document.getElementById("result").textContent = "🎉 Correct! Well Done!";
        document.getElementById("result").style.color = "green";
      } else {
        document.getElementById("result").textContent = "❌ Wrong! Try Again.";
        document.getElementById("result").style.color = "red";
      }
    };
  });
}

document.getElementById("next").addEventListener("click", generateQuestion);


generateQuestion();
