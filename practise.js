let butt = document.getElementById('btn');
console.log(butt.value);
let dis= document.getElementById('display'); 
dis.value= butt.value;            
function displayy(inputt){
dis.value += inputt;
}

function erase(){
    dis.value="";
}

function operation(){
    let op=eval(dis.value);
    dis.value=op;

    console.log(`${op}`);
}