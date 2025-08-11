const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2025.7.18/v1/currencies"

const dropdown = document.querySelectorAll(".dropdown select")
const exchange_rate = document.querySelector("#btn")
const amt = document.querySelector(".amount input")
const fromCurr = document.querySelector(".from select")
const toCurr = document.querySelector(".to select")
const msg = document.querySelector(".msg")

for(let select of dropdown){
    for(currCode in countryList){
        // console.log(currCode)

        let newOption = document.createElement("option")
        newOption.innerText = currCode
        newOption.value = currCode

        select.append(newOption)


if(select.name === "from" && currCode === "USD"){
    newOption.selected = "selected"
}
else if(select.name === "to" && currCode === "INR"){
    newOption.selected = "selected"
}

    }

    select.addEventListener("change",(event)=>{
        updateFlag(event.target)
    })
}


const updateFlag = (element) =>{
    let key = element.value
   console.log(element.value)
    // console.log(countryList[key])


    let image = element.parentElement.querySelector("img")
    
    image.src = `https://flagsapi.com/${countryList[key]}/flat/64.png`

}



exchange_rate.addEventListener("click",async (evt)=>{
    // console.log(amt.value)
    evt.preventDefault()
    let amount = amt.value
    if(amount === "" || amount < 1){
        amount = 1
        amt.value = 1

    }
    
    console.log(amt.value)


    // console.log(fromCurr.value)
    // console.log(fromCurr.value.toLowerCase())

    fromCurr_lower = fromCurr.value.toLowerCase()
    // console.log(toCurr.value)
    // console.log(toCurr.value.toLowerCase())

    toCurr_lower = toCurr.value.toLowerCase();

    const URL = `${BASE_URL}/${fromCurr_lower}.json`
    // console.log(URL)


    let response = await fetch(URL)
    // console.log(response)


    let data = await response.json()
    console.log(data)

    const rate = data[fromCurr_lower][toCurr_lower]
    const convertedAmount = amount * rate

    console.log(convertedAmount)




    msg.innerText = `${amount} ${fromCurr.value} = ${convertedAmount} ${toCurr.value}`

})