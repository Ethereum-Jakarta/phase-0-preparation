//menambahkan tombol x(close)
let myNodeList = document.getElementsByTagName('LI');
for (let i = 0; i < myNodeList.length; i++) {
    let span = document.createElement('SPAN');
    let x = document.createTextNode("\u00D7");
    span.className = "close";
    span.append(x);
    myNodeList[i].append(span);
}

//mengoprasikan tombol close
let close = document.getElementsByClassName("close");
for (let i = 0; i < close.length; i++) {
    close[i].onclick = function() {
        close[i].parentElement.style.display = 'none';
    }
}

//menambahkan simbol selesai
let list = document.querySelector('UL');
list.addEventListener("click", function(ev) {
    if (ev.target.tagName === "LI") {
        ev.target.classList.toggle('checked');
    }
}, false);

//fungsi tambah item
function newElement() {
    let item = document.createElement("LI");
    let inputValue = document.getElementById("myInput").value; 
    item.append(inputValue);
    if (inputValue == 0) {
        alert("You must write something");
    } else {
        document.getElementById("myUL").append(item);
    }
    document.getElementById("myInput").value = '';

    //menambahkan tombol close
    let span = document.createElement("SPAN");
    let x = document.createTextNode('\u00D7');
    span.className = 'close';
    span.append(x);
    item.append(span);

    //oprasi tombol close
    for (let i = 0; i < close.length; i++) {
        close[i].onclick = function() {
            close[i].parentElement.style.display = 'none';
        }
    }
}

//fungsi searching alakadarnya hehe
function searching() {
    let searchValue = document.getElementById("mySearch").value;
    if (searchValue == 0) {
        alert('masukkan kata kunci');
    } else {
        let res = [];
        for (let i = 0; i < myNodeList.length; i++) {
        let count = 0;
        let list = myNodeList[i].textContent;
            for (let j = 0; j < searchValue.length; j++) {
                let con = 0;
                for (let k = j; k < list.length; k++) {
                    if (searchValue[j].toLowerCase() === list[k].toLowerCase()) {
                        con++;
                        break;
                    }
                }
                if (con === 1) count++;
            }
            if (count === searchValue.length) {
                res.push(list.slice(0, list.length - 1));
            }
        }
        if (res.length === 0) {
            alert('tidak ada item yang sesuai');
        } else {
            alert(res);
        }
    }
    document.getElementById("mySearch").value = '';
}