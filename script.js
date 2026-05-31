let buttons = document.getElementById("button-container");
let Display = document.getElementById("display");
let currentInput = "";

const ButtonNames = ['C', '1', '2', '+', '3', '4',  '-', '5', '6', '*', '7', '8', '/', '=', '9', '0', '.'];



ButtonNames.forEach(function(val){
    let btn = document.createElement("button");
    btn.innerText = val;
    buttons.appendChild(btn);

    btn.addEventListener("click", function() {
   if (val !== "=" && val !== "C") {
    currentInput = currentInput + val;
    Display.value = currentInput;
}

     if(val === "C"){
        Display.value = ""; 
        currentInput = "";
       console.log();
      
    }

   else if(val === "="){
    Display.style.currentInput = "blure(2px)";
    let result = eval(currentInput);
    Display.value = result;

    }

    else {  
    Display.value = currentInput;
}

});

});









