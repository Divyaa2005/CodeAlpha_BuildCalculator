const result = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.textContent === "C") {
      result.value = "";
    } else if (btn.textContent === "=") {
      try {
        result.value = eval(result.value);
      } catch {
        result.value = "Error";
      }
    } else {
      result.value += btn.textContent;
    }
  });
});

// Bonus: Keyboard support
document.addEventListener("keydown", (e) => {
  if ((/[0-9+\-*/.]/).test(e.key)) {
    result.value += e.key;
  } else if (e.key === "Enter") {
    try {
      result.value = eval(result.value);
    } catch {
      result.value = "Error";
    }
  } else if (e.key === "Backspace") {
    result.value = result.value.slice(0, -1);
  } else if (e.key === "Escape") {
    result.value = "";
  }
});
