let count = 10;
let timer = null;

function counter() {
    document.getElementById("counter").innerText = count;

    if (count > 0) {
        count--;
        timer = setTimeout(counter, 1000);
    } else {
        document.getElementById("counter").innerText = "Finished";
        timer = null;
    }
}

counter();