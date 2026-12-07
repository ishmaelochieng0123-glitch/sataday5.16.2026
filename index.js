const display=document.getElementById('display');
const buttonsContainer = document.querySelector('.buttons');
//*keeping track of mathematical expressions
let currentExpression = "";
buttonsContainer.addEventListener('click',(event) => {
    //*to make sure the user clicks a button
    if(!event.target.classList.contains('btn'))return;

    const target = event.target
    const value= target.getAttribute('data-value');

    if(target.id=== 'clear'){
        //*clear everything
        currentExpression="";
        display.value="0";
    }
      else if(target.id==='equal'){
        //*evaluate the expression
        try{
            if(currentExpression !== ""){
                //*using function to calculate alternative evaluations
                const result=new Function(`return ${currentExpression}`)();
                display.value=result;
                currentExpression=result.toString();
                //*Allow further math on the result
            }
        }
         catch(error){
            display.value="Error";
            currentExpression="";
         }        
    }
    else{
        //* A number or operator button presed
     currentExpression +=value; 
     display.value=currentExpression;
    
    }
});
