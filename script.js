
// function changeHeading(){
//     let a=document.getElementById("heading")
//     a.innerHTML="hii  from js"

// }
function bmi() {

    let h= (document.getElementById("height").value);
    let weight = (document.getElementById("weight").value);
    let height=h/100
    let result = weight / (height * height);
    let rs = result.toFixed(2);
    let a=  document.getElementById("bmiresult")
    let r=""
    if(rs < 18){
        r=("Under weight"  + rs);

        a.innerHTML=r
    }
    else if(rs >= 18 && rs <= 25){
        r=("normal" + rs);
        a.innerHTML=r
    }
    else{
        r=("Over weight" + rs);
        a.innerHTML=r
    }
}

     
     
         
    



    



