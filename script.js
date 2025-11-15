let boxes = document.querySelectorAll(".boxes");
let showX = true;
let show1 = document.querySelector(".show1");
let show2 = document.querySelector(".show2");
let message = document.querySelector(".message"); 
let span = document.querySelector("#Result"); 
let xSound = document.querySelector("#Sound");

let winningcondition = [
    [0,1,2],
       [3,4,5],
    [6,7,8],
            [0,3,6],
        [1,4,7],
     [2,5,8],
                [0,4,8],
        [2,4,6],
];

boxes.forEach(box => {
    box.addEventListener('click', () => {

        if (box.innerText !== "") return;

        if (showX){
            box.innerText = "X";
            box.style.color = "#9d4be9";
            show1.classList.remove("show2");
            show1.classList.add("show1");
            show1.innerText = "X";
            showX = false;
        } else {
            box.innerText = "0";
            box.style.color = "#269be9ff";
            show1.classList.remove("show1");
            show1.classList.add("show2");
            show1.innerText = "0";
            showX = true;
        }
        checkWinner(); 
    });
});
function checkWinner() {
    for (let condition of winningcondition) {
        let box1 = boxes[condition[0]].innerText;
        let box2 = boxes[condition[1]].innerText;
        let box3 = boxes[condition[2]].innerText;

        if (box1 !== "" && box2 !== "" && box3 !== "") {
            if (box1 === box2 && box2 === box3) {
                showresult(box1);
            }
        }
    }
function showresult(winner) {
    message.classList.remove("hide");
    message.classList.add("show");
if(winner === "0"){
span.innerText = "0 Wins!";
Sound.play();
}
else{
span.innerText = "X Wins!";
Sound.play();
}
}
 }

