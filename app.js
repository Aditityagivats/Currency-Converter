const baseUrl = "https://api.frankfurter.app/latest";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn= document.querySelector("button");
const fromCurrency = document.querySelector("#from");
const toCurrency = document.querySelector("#to");

for(let select of dropdowns){
    for(currCodes in countryList){
        let newoption =document.createElement("option");
         newoption.innerText = currCodes;
        newoption.value = currCodes;       

        if(select.id === "from" && currCodes === "INR"){
                newoption.selected="selected";
        }
        else if(select.id === "to" && currCodes === "USD"){
                newoption.selected="selected";
        }
        select.append(newoption);

    }

    select.addEventListener("change",(e)=>{
        updateFlag(e.target);

    });


}

const updateFlag =(element)=>{
    let currCode = element.value;
    let countryCode= countryList[currCode];
    let newSrc= `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src=newSrc;
};

btn.addEventListener("click",async (e)=>{
    e.preventDefault();
    let amount=document.querySelector("#amount");
    let amntVal =amount.value;

    // if user entered 0 or negative value to convert
    if(amntVal==="" || amntVal<1)
        {
        alert("Please enter a valid amount");
        amntVal=1;
        amount.value=1;
        }

    let url = `${baseUrl}?from=${fromCurrency.value}&to=${toCurrency.value}`;
    let response = await fetch(url);
    let data = await response.json();
    let exchangeRate = data.rates[toCurrency.value];
    
    let finalAmount = amntVal * exchangeRate;
    console.log(finalAmount);
     document.querySelector(".message").innerText = `${amntVal} ${fromCurrency.value} = ${finalAmount.toFixed(2)} ${toCurrency.value} `;
     
});