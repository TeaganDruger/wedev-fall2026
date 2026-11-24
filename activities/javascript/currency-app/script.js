function convertCurrency(){
    let USD = document.getElementById("money").value;

    let USDmessage = document.getElementById("USD");
    let EURmessage = document.getElementById("EUR");
    let GBPmessage = document.getElementById("GBP");
    let CADmessage = document.getElementById("CAD");
    let CHFmessage = document.getElementById("CHF");
    let JPYmessage = document.getElementById("JPY");

    USDmessage.textContent = "Amount entered: $" + USD + "USD";
    EURmessage.textContent = "EUR: " + "€" + (USD*0.91);
    GBPmessage.textContent = "GBP: " + "£" + (Math.round(USD*0.76) * Math.pow(10,4))/Math.pow(10, 4);
    CADmessage.textContent = "CAD: " +"$" + (USD*1.43);
    CHFmessage.textContent = "CHF: " + (USD*0.84);
    JPYmessage.textContent = "JPY: " + "¥" + (USD*158.46);
}

// Math.round(number * Math.pow(10, n)) 
// / Math.pow(10, n);
// n is numebr of decmial places