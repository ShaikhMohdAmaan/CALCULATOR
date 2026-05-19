function cleardisplay() {
    document.getElementById('display').value = "";
}

function append(value) {
    const display=document.getElementById('display');
    display.value += value;
}

function calculate() {
    let expression=document.getElementById('display').value;
    expression=expression.replace(/\^2/g,'**2');
    try {
        let result=eval(expression);
        if(result==undefined || result==Infinity || isNaN(result)) {
            throw new Error('invalid operation');
        }
        document.getElementById('display').value=result;
    }catch (e) {
        document.getElementById('display').value='Error';
    }
}