let title = document.getElementById("Title")
let price = document.getElementById("Price")
let taxes = document.getElementById("Taxes")
let ads = document.getElementById("Ads")
let discount = document.getElementById("Discount")
let category = document.getElementById("Category")
let count = document.getElementById("Count")
let search = document.getElementById("Search")
let total = document.getElementById("span")

function getTotal () {
    if (price.value != ' ') {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value
    total.innerHTML = result
    total.style.backgroundColor = 'green'
    }
    else {
        total.innerHTML = ''
        total.style.backgroundColor = 'red'

    }
}

