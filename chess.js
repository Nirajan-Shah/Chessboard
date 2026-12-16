// const white = document.getElementsByClassName("white"); 
// const black = document.getElementsByClassName("black")


// for (let i = 0 ; i < box.length; i++){
//     white[i].addEventListener( "mouseover", function(){
//         white[i].style.border = "5px solid red"; 
//     }
// );
// }


var white = document.getElementsByClassName("white");
var black = document.getElementsByClassName("black");

var mouseOver = false;
var mouseOut = false;
var mouseClick = false;



// var i = 0; 
// var i = 0; 



function mOverAdd() { /*It is just a parameter, the arguments haven't been passed yet.  */
    function whiteBox(event) {
    event.currentTarget.style.border = "5px solid khaki";
     
}

function blackBox(event){
    // console.log(event.target)
    event.currentTarget.style.border = "5px solid khaki";
}
    for (let i = 0; i < white.length; i++) {
        white[i].addEventListener('mouseover', whiteBox);
    }

    for (let i = 0; i < black.length; i++) {
        black[i].addEventListener('mouseover', blackBox);
    };
    mouseOver = true;
}

function mOutAdd() {
    function whiteBox(event) {
    event.currentTarget.style.border = "0";
     
}

function blackBox(event){
    // console.log(event.target)
    event.currentTarget.style.border = "0";
}
    for (let i = 0; i < white.length; i++) {
        white[i].addEventListener("mouseout", whiteBox); 
    };

    for (let i = 0; i < black.length; i++) {
        black[i].addEventListener("mouseout", blackBox); 
    };
    mouseOut = true;
}



function mClickAdd() {
    for (let i = 0; i < white.length; i++) {
        white[i].addEventListener("click", function () {
            white[i].style.border = "5px solid khaki";
        });
    };

    for (let i = 0; i < black.length; i++) {
        black[i].addEventListener("click", function () {
            black[i].style.border = "5px solid khaki";
        });
    };
    mouseClick = true;
}



// function mOverRem(){
//     for (let i = 0; i < white.length; i++) {

//     };
//     mouseOver = false; 

// };

// const whiteBox = () => whiteBox





// mOverAdd(); 
//  white[0].removeEventListener("mouseover", white);



// mouseOver();
// mOverAdd(); 
// mOverRem(); 
// mOutAdd();
// mOutAdd(white, black);
// mClickAdd(white, black);  

mOverAdd();
mOutAdd(); 
console.log(mouseOver);
console.log(mouseOut);
console.log(mouseClick);




// console.log(white.length);
// console.log(black);
// console.log(length);

// for(let i = 0; i<box.length; i++){

// }



// Problem 1: Adding border to the white class resultus in gap between the boxes.
// Solution: Propose adding box-sizing-border-box.
// Problem 2: x is not a function. This error was encountered because I missed a 's' in getELementsByClassName.
// Solution:  Fixed the error by adding '
// Problem 3: Got a error saying that the called function mouseOver() is not a function. It happened because I was
// not passing parameters to the function. I assumed global variable x would suffice.
// Solution: Passed parameters to the function. This solution did not work. I was wrong. "Is not a function" error
// occured because I was used keywords like mouseOver or addMouseOver which is reserved.
// Damn it, white is a reserved keyword too? Is it because variable name and function name the same? May need to learn about hoisting.
// Function declaration takes precedence over variable declaration during hoisting.
/* Notes
var is a global variable and works inside a function. 
*/
// .currentTarget fixed the problem of double borders. Event bubbling. 

// A function inside a function cannot be called outside without return innerFunction();

