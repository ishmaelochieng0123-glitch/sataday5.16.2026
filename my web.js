const display = document.getElementById('display');
const buttonsContainers = document.querySelector('.buttons');
//*keeping track of mathematicle expression
let currentExpression = "";
 buttonsContainers.addEventListener('click', (Event) => {
     //*to make sure that the user clicks a button
     if (!Event.target.classList.contain('btn'))return;

     const target = Event.target;
     const value = target.getAtribute('data-value');


     if (target.id === 'clear') {
       //clear everything
       currentExpression = "";
       display.value="0";
     }
     else if(target.id ==='equal'){
     //Evaluate the expression
       try {
         if (currentExpression !== "") {
           //using functions to culculate alternative
           const result = newFunction(`return $ {currentExpression}`)();
           display.value = result;
           currentExpression = result.toString();
           //alow further math on the result
         }
       } catch (error) {
         display.value = "Error";
         currentExpression = "";
       }
      }
      else {
       //`a number or an operator button was pressed
       currentExpression += value;
       display.value = currentExpression;
     }
   });