const button = document.getElementById("btn");
const h1 = document.getElementsByClassName("h1");
let btnClickCount = 0;

button.addEventListener("click", () => {
    if (btnClickCount % 2 == 0) {
        h1[0].style.backgroundColor = '#000';
    } else {
        h1[0].style.backgroundColor = 'rgb(43, 72, 40)';
    }
    
    btnClickCount += 1;
});