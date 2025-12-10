function add(result,value){
    return result+value;
}
function sub(result,value){
    return result-value;
}
function mult(result,value){
    return result*value;
}

function div(result,value){
    return result/value;
}


let numbers_all=[];
let result=[];

function is_last_mthd(){
    const mths=document.querySelectorAll(".mthd");
    for (let i=0; i<mths.length;i++){
        if(mths[i].dataset.value===result[result.length-1]){
            return true;
        }
    }
    return false;   
}
function all_clear(){
    result=[];
    numbers_all=[];
    document.querySelector(".results").innerHTML="";
}

function is_it_suitable_for_a_dot(){
    if(is_last_mthd()){
        return false;
    }
    else if( numbers_all.length===0){
        return false;
    }
    else if(!is_last_mthd()){
        let lastNum=numbers_all[numbers_all.length-1]
        if(lastNum.length===1){
            return true;
        }
        else{
            for(let i=0;i<lastNum.length;i++){
                if(lastNum[i]=="."){
                    return false;
                }
            }
            return true;
        }
    }

}

function undo() {
    let output = document.querySelector(".results").innerHTML;
    let updated = output.slice(0, output.length - 1);
    document.querySelector(".results").innerHTML = updated;

    // If last entry is a number and has more than one digit, remove only the last digit
    if (result.length > 0 && !is_last_mthd()) {
        let lastNum = numbers_all[numbers_all.length - 1];
        if (lastNum.length > 1) {
            // Remove last digit
            lastNum = lastNum.slice(0, -1);
            numbers_all[numbers_all.length - 1] = lastNum;
            result[result.length - 1] = lastNum;
        } else {
            // Remove the whole number
            numbers_all.pop();
            result.pop();
        }
    } else {
        // If last entry is an operator, just pop it
        result.pop();
    }
}
function plus_minus() {
    if(result.length===0) return;
    let last = result[result.length - 1];
    if (last.startsWith("-")) {
        last = last.slice(1); // Remove the minus sign
    } else {
        last = "-" + last; // Add the minus sign
    }
    result[result.length - 1] = last;
    numbers_all[numbers_all.length - 1] = last;
    updateDisplay();
}

function updateDisplay(){
    let display_string="";
    for (let i = 0; i < result.length; i++) {
        let item = result[i];
        if (i > 0 && !isNaN(item) && Number(item) < 0) {
            display_string += `(${item})`; 
        } else {
            display_string += item;
        }
    }
    
    document.querySelector(".results").innerHTML = display_string;

}

function equal(){
    for (let i = 1; i < result.length - 1; i += 2) {
        if (result[i] === "×" || result[i] === "÷") {
            let ans;
            let num1 = Number(result[i - 1]);
            let num2 = Number(result[i + 1]);

            if (result[i] === "×") {
                ans = mult(num1, num2);
            } else {
                // Handle divide by zero here!
                if (num2 === 0) {
                    alert("Error: Cannot divide by 0");
                    return; 
                }
                ans = div(num1, num2);
            }

            // Update the array: remove num1, op, num2 and insert ans
            // Arrays have a method .splice(start, deleteCount, item)
            result.splice(i - 1, 3, ans.toString()); 

            // CRITICAL: Since we removed 3 items and added 1, the array is shorter.
            // We must move 'i' back so we don't skip the next operator.
            i -= 2; 
        }
    }
    for(let i=1;i<result.length-1;i +=2){
        if(result[i]==="+"){
            result[i+1]=add(Number(result[i-1]),Number(result[i+1]));
            
        }
        else if(result[i]==="-"){
            result[i+1]=sub(Number(result[i-1]),Number(result[i+1]));
           
        }
    }
    document.querySelector(".results").innerHTML = result[result.length-1];
    let lastNum=result[result.length-1];
    let str=lastNum.toString()
    result=[];
    result.push(str);
    numbers_all=[];
    numbers_all.push(str);
}

document.addEventListener("DOMContentLoaded",function(){
    document.querySelectorAll("button").forEach(numbers=>{
        numbers.onclick=function(){
            if(event.target.classList.contains("mthd")){
                if(is_last_mthd()){
                    let output = document.querySelector(".results").innerHTML;
                    let updated = output.slice(0, output.length - 1);
                    document.querySelector(".results").innerHTML = updated + numbers.dataset.value;
                    result[result.length - 1] = numbers.dataset.value;
                }
                
                else{
    
                    result.push(numbers.dataset.value);
                    document.querySelector(".results").innerHTML=document.querySelector(".results").innerHTML+`${numbers.dataset.value}`;
                }
            }
            else if(event.target.classList.contains("all_clear")){
                all_clear();
                ;
            }

            else if(event.target.classList.contains("numbers")){
                let value=numbers.dataset.value;
                
                if(!is_last_mthd() && numbers_all.length!=0){
                    value=numbers_all[numbers_all.length-1]+value;
                    numbers_all.pop();
                    result.pop();
                }
                result.push(value);
                numbers_all.push(value)
                document.querySelector(".results").innerHTML=document.querySelector(".results").innerHTML+`${numbers.dataset.value}`;
            }
            else if (event.target.classList.contains("del")){
                undo();   
            }
            else if (event.target.classList.contains("equal")){
                equal();   
            }
            else if(event.target.classList.contains("dot")){
                if(is_it_suitable_for_a_dot()){
                    document.querySelector(".results").innerHTML=document.querySelector(".results").innerHTML+`${numbers.dataset.value}`;
                    let lastNum=numbers_all[numbers_all.length-1];
                    lastNum=numbers_all[numbers_all.length-1]+numbers.dataset.value;
                    numbers_all.pop();
                    numbers_all.push(lastNum);
                    result.pop();
                    result.push(lastNum);
                }
            }
            else if(event.target.classList.contains("plus_minus")){
                plus_minus();
            }
        }
    })
})
