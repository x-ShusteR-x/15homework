// 1. שינוי צבע ודיב
let timeoutId = null;
const colorBtn = document.getElementById("colorBtn");
const cancelBtn = document.getElementById("cancelBtn");
const myDiv = document.getElementById("myDiv");

colorBtn.onclick = function() {
  colorBtn.disabled = true;
  timeoutId = setTimeout(function() {
    myDiv.style.background = "blue";
    colorBtn.disabled = false;
  }, 2000);
};

cancelBtn.onclick = function() {
  if (timeoutId !== null) {
    clearTimeout(timeoutId);
    timeoutId = null;
    colorBtn.disabled = false;
  }
};


function startTimer() {
  let time = 5;
  let timerDiv = document.getElementById("timer");
  timerDiv.innerText = time;
  let timerId = setInterval(function() {
    time--;
    timerDiv.innerText = time >= 0 ? time : "הזמן נגמר";
    if (time < 0) {
      clearInterval(timerId);
    }
  }, 1000);
}


function customIndexOf(str, char) {
  if (!str || typeof str !== "string" || char.length !== 1) return -1;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) return i;
  }
  return -1;
}


function customIndexOf(str, char) {
  if (typeof str !== "string") {
    throw new Error("הפרמטר הראשון חייב להיות מחרוזת");
  }
  if (typeof char !== "string" || char.length !== 1) {
    throw new Error("הפרמטר השני חייב להיות תו בודד");
  }
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) return i;
  }
  throw new Error("התו לא נמצא במחרוזת");
}

function runCustomIndexOf() {
  const str = document.getElementById("strInput").value;
  const char = document.getElementById("charInput").value;
  try {
    const idx = customIndexOf(str, char);
    document.getElementById("indexResult").innerText = "האינדקס הוא: " + idx;
    console.log("האינדקס הוא:", idx);
  } catch (err) {
    document.getElementById("indexResult").innerText = "שגיאה: " + err.message;
    console.log("שגיאה:", err.message);
  }
}


function loadUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(users => {
      let usersList = document.getElementById("usersList");
      usersList.innerHTML = "";
      users.forEach(user => {
        let li = document.createElement("li");
        li.innerText = user.username + " - " + user.address.city;
        usersList.appendChild(li);
      });
    });
}
