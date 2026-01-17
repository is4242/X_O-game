let turn = "x"

let title = document.querySelector(".title")
let winarray = []
let array = []

function end (num1,num2,num3){
    title.innerHTML =`${winarray[num1]} winner`
        document.getElementById("item"+num1).style.backgroundColor="#000"
        document.getElementById("item"+num2).style.backgroundColor="#000"
        document.getElementById("item"+num3).style.backgroundColor="#000"
      let setinter=   setInterval(() =>{title.innerHTML+="."}, 1000);
      //   كود إعادة تحميل صفحة
let reload = setTimeout(() => {location.reload()}, 3000);
// كود توقف أستخدام صفحة
document.body.style.pointerEvents="none"

}
function fals(){
    let board = winarray.slice(1);

    if (!board.includes("")) {
        title.innerHTML=`Not winner`
        setInterval(() =>{title.innerHTML+="."}, 1000);
        setTimeout(() => {location.reload()}, 3000);

    }
}

function winner(){

    for(let i = 1; i < 10;i++){
        winarray [i] = document.getElementById("item"+i).innerHTML
    }
    if(winarray[1]===winarray[2]&& winarray[2]===winarray[3] && winarray[2]!=""){
    end(1,2,3)
    return;
    }
 else if(winarray[4]===winarray[5]&& winarray[5]===winarray[6] && winarray[5]!=""){
    console.log("done")
    end(4,5,6)
    return;

 }

 else if(winarray[7]===winarray[8]&& winarray[8]===winarray[9] && winarray[8]!=""){
    console.log("done")
    end(7,8,9)
    return;
 }

// 

 else if(winarray[1]===winarray[4]&& winarray[4]===winarray[7] && winarray[4]!=""){
    console.log("done")
    end(1,4,7)
    return;

 }

 else if(winarray[2]===winarray[5]&& winarray[5]===winarray[8] && winarray[5]!=""){
    console.log("done")
    end(2,5,8)
    return;

 }

 else if(winarray[3]===winarray[6]&& winarray[6]===winarray[9]  && winarray[6]!=""){
    console.log("done")
    end(3,6,9)
    return;

 }

// 
 else if(winarray[3]===winarray[5]&& winarray[5]===winarray[7]  && winarray[5] !=""){
    console.log("done")
    end(3,5,7)
    return;

 }
 else if(winarray[1]===winarray[5]&& winarray[5]===winarray[9] && winarray[5] !=""){
    console.log("done")
    end(1,5,9)
    return;

 }
//  كود الغش

//  else if(winarray[5]===winarray[6]&&winarray[6]===winarray[8] && winarray[5]!=""||winarray[5]===winarray[4]&& winarray[5]!=""){
//    end(5,6,8)
//    return;
//  }

 fals()

}

console.log(winarray)
function game(id){
let ele = document.getElementById(id)
    if(turn === "x" && ele.innerHTML=='' ){
        title.innerHTML="o"
        title.classList.add("l")
ele.innerHTML='x'
// ele.classList.add("s")
// setTimeout(() => {
//    ele.classList.remove("s")
// }, 1000);
turn = "o"        
        //   array.push(turn)

}
   else if (turn === "o"&& ele.innerHTML=="" ){
    title.innerHTML="x"
    ele.innerHTML="o"
   //  ele.classList.add("s")
    title.classList.add("l")
    turn ="x"
        // array.push(turn)

   }
winner()
}

console.log(array)