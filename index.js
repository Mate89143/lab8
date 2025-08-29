// Función para calcular la propina
function calculateTip(billAmount, tipPercentage) {
    return billAmount * (tipPercentage / 100);
}

// Ejemplo
console.log(calculateTip(100, 10));

function calculateTip(billAmount, tipPercentage) {
    if (typeof billAmount !== 'number' || typeof tipPercentage !== 'number' ||
        billAmount < 0 || tipPercentage < 0) {
        throw new Error('Ambos parámetros deben ser números positivos');
    }
    
    return billAmount * (tipPercentage / 100);
}

