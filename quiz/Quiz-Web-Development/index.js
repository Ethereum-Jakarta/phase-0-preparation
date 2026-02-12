// Create a "close" button and append it to each list item
const myNodelist = document.getElementsByTagName("LI");
for (let i = 0; i < myNodelist.length; i++) {
  const span = document.createElement("SPAN");
  const txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  myNodelist[i].appendChild(span);
}

// Click on a close button to hide the current list item
const close = document.getElementsByClassName("close");

for (let i = 0; i < close.length; i++) {
  close[i].onclick = function () {
    var div = this.parentElement;
    div.style.display = "none";
  };
}

// Add a "checked" symbol when clicking on a list item
const list = document.querySelector("ul");
list.addEventListener(
  "click",
  (e) => {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
    }
  },
  false
);

// Create a new list item when clicking on the "Add" button
const newElement = () => {
  const li = document.createElement("li");
  const inputValue = document.getElementById("myInput").value;
  const t = document.createTextNode(inputValue);
  li.appendChild(t);
  if (inputValue === "") {
    alert("You must write something!");
  } else {
    document.getElementById("myUL").appendChild(li);
  }
  document.getElementById("myInput").value = "";

  const span = document.createElement("SPAN");
  const txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  li.appendChild(span);

  for (i = 0; i < close.length; i++) {
    close[i].onclick = (e) => {
      const li = e.target.parentElement;
      li.style.display = "none";
    };
  }
};

// Search Element
const searchElement = () => {
  const searchValue = document
    .getElementById("searchInput")
    .value.toLowerCase();
  let found = false;
  for (let i = 0; i < myNodelist.length; i++) {
    const listValue = myNodelist[i].textContent.toLowerCase();
    const cleanValue = listValue.replace("\u00D7", "");
    if (cleanValue.includes(searchValue)) {
      myNodelist[i].style.display = "block";
      found = true;
    } else {
      myNodelist[i].style.display = "none";
    }
  }
  if (!found || !searchValue) {
    alert("kosong");
    for (let i = 0; i < myNodelist.length; i++) {
      myNodelist[i].style.display = "block";
    }
    return;
  }
};
