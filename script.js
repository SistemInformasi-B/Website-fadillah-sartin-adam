function checkNumber(){

let value=document.getElementById("inputNumber").value;

let integer=/^-?\d+$/;
let decimal=/^-?\d+\.\d+$/;
let scientific=/^-?\d+(\.\d+)?\s*x\s*10\^-?\d+$/i;

let result="";
let type="";
let desc="";

if(scientific.test(value)){
result="YES";
type="Type: Scientific Number";
desc=value+" adalah notasi ilmiah.";
document.getElementById("result").className="yes";
}

else if(integer.test(value)){
result="YES";
type="Type: Integer Number";
desc='"'+value+'" adalah bilangan bulat, tetapi bukan scientific notation atau decimal.';
document.getElementById("result").className="yes";
}

else if(decimal.test(value)){
result="YES";
type="Type: Decimal Number";
desc=value+" adalah bilangan desimal.";
document.getElementById("result").className="yes";
}

else{
result="NO";
type="Format tidak valid";
desc="";
document.getElementById("result").className="no";
}

document.getElementById("result").innerHTML="Result: "+result;
document.getElementById("type").innerHTML=type;
document.getElementById("desc").innerHTML=desc;

}

function clearInput(){
document.getElementById("inputNumber").value="";
document.getElementById("result").innerHTML="";
document.getElementById("type").innerHTML="";
document.getElementById("desc").innerHTML="";
}

function example(){
document.getElementById("inputNumber").value="3 x 10^2";
checkNumber();
}

function copyResult(){
let text=document.getElementById("result").innerText+" "+document.getElementById("type").innerText;
navigator.clipboard.writeText(text);
alert("Result copied!");
}