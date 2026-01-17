const converButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".currency-select")

function convertvelues() {
    const inputCurrency = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConvert = document.querySelector(".currency-value")


    console.log(currencySelect.value)
    const dolarToday = 5.37
    const euroToday = 6.23
    const libraToday = 7.19
    const ieneToday = 29.47

    const convertedValue = inputCurrency / dolarToday

    if (currencySelect.value === "dolar") {
        currencyValueConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        })
            .format(convertedValue)
    }

    if (currencySelect.value === "euro") {
        currencyValueConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        })
            .format(inputCurrency / euroToday)
    }

    if (currencySelect.value === "libra"){
        currencyValueConvert.innerHTML = new Intl.NumberFormat("en-GB", {   
            style: "currency",
            currency: "GBP"
        })
            .format(inputCurrency / libraToday) 
    }

    if (currencySelect.value === "iene") {
        currencyValueConvert.innerHTML = new Intl.NumberFormat("ja-JP", {
            style: "currency",
            currency: "JPY"
        })
            .format(inputCurrency / ieneToday)
    
        }
    

    currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
        .format(inputCurrency)


    console.log(convertedValue)
}
function changeCurrency() {
    const currencyName = document.getElementById("currenct-name") 
    const currencyImage = document.querySelector(".currency-img")

    if (currencySelect.value === "dolar") {
        currencyName.innerHTML = "Dólar"
        currencyImage.src = "./assets/Black Friday Sale - Bridesmaid Dresses.jpg"   
    }

    if (currencySelect.value === "euro") {
        currencyName.innerHTML = "Euro"
        currencyImage.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Euro_symbol.svg/960px-Euro_symbol.svg.png"
    }   

    if (currencySelect.value === "libra"){
        currencyName.innerHTML = "Libra Esterlina"
        currencyImage.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS5_RtIjvCr3WhyMR694Wpq85nJTL_RbE9wA&s"
    }

    if (currencySelect.value === "iene"){
        currencyName.innerHTML = "Iene Japonês"
        currencyImage.src = "https://images.vexels.com/media/users/3/136254/isolated/preview/b7452439828fa3866906fef1c585fde6-icone-de-moeda-iene-japonesa.png"
    }

    convertvelues()
}

currencySelect.addEventListener("change",changeCurrency )
converButton.addEventListener("click", convertvelues)