const aside = document.querySelector("aside")
const cartIcon = document.querySelector(".icon-cart")
const divInputBtn = document.querySelector(".div-inpt-btn")
const ENDPOINT = "https://striveschool-api.herokuapp.com/books"
const firstRow = document.querySelector(".first-row")
const inputSearch = document.querySelector(".input")
const btnSearch = document.querySelector(".btn-search")
const rowAddCart = document.querySelector(".add-cart-row")
const btnAdd = document.querySelector(".button-add")
const btnremove = document.querySelector(".button-remove")
let arrayCardInCart = []
const countItemsP = document.querySelector(".count-items")
const emptyBtn = document.querySelector(".empty-btn")
const arrayCardRedBorder = []


cartIcon.addEventListener("click", () => {
    aside.classList.toggle("aside-show")
    divInputBtn.classList.toggle("translate-input-btn")
})

const getBookData = async () => {
    try {
        const response = await fetch(ENDPOINT)
        return await response.json()
    } catch (error) {
        console.log(error)
    }

}
getBookData().then(data => console.log(data))

const getcards = async () => {
    const arrayBooks = await getBookData()

    arrayBooks.forEach(book => {
        createdCards(book)
    });

}

const createdCards = (book) => {
    const divCard = document.createElement("div")
    divCard.classList.add("col-12", "col-sm-6", "col-lg-3", "col-xl-2")

    const footerCard = document.createElement("div")
    footerCard.classList.add("d-flex", "justify-content-between", "p-1")

    const card = document.createElement("div")
    card.classList.add("card")

    const img = document.createElement("img")
    img.src = book.img

    const title = document.createElement("h3")
    title.innerText = book.title

    const price = document.createElement("p")
    price.innerText = book.price + "€"

    const btnAddToCart = document.createElement("button")
    btnAddToCart.classList.add("btn", "btn-primary", "p-1", "button-add")
    btnAddToCart.innerText = "Add to cart"

    btnAddToCart.addEventListener("click", () => {
        
        card.classList.add("change-color")
        arrayCardRedBorder.push(card)
        arrayCardInCart.push(addCart(book))
        calculateCartItemsLength()
        console.log(arrayCardRedBorder)
    })
    
    footerCard.append(price, btnAddToCart)
    card.append(img, title, footerCard)
    divCard.appendChild(card)
    firstRow.appendChild(divCard)
}

getcards()

const searchBook = async () => {
    const inputValue = inputSearch.value.toLowerCase()
    const arrayBooks = await getBookData()

    const results = arrayBooks.filter(book =>
        book.title.toLowerCase().includes(inputValue.slice(0,3))
    )

    clearResult()
    if (results.length > 0) {
        results.forEach(book => {
            createdCards(book)
        })
    } else {
        console.log("result not find")
    }
}

btnSearch.addEventListener("click", () => {
    searchBook()
})

const clearResult = () => {
    firstRow.innerText = ""
}

const addCart = (book) => {
    const divCard = document.createElement("div")
    divCard.classList.add("col-6")

    const card = document.createElement("div")
    card.classList.add("card")

    const footerCard = document.createElement("div")
    footerCard.classList.add("d-flex", "justify-content-between", "p-1")

    const img = document.createElement("img")
    img.src = book.img

    const title = document.createElement("h3")
    title.innerText = book.title

    const price = document.createElement("p")
    price.innerText = book.price + "€"

    const btnDeleteToCart = document.createElement("button")
    btnDeleteToCart.classList.add("btn", "btn-primary", "p-1", "button-remove")
    btnDeleteToCart.innerText = "Remove"

    btnDeleteToCart.addEventListener("click", (event)=> {
        removeToCart(book)
        card.parentElement.remove()
        calculateCartItemsLength()  
        removeRedBorder() 
    })

    footerCard.append(price, btnDeleteToCart)
    card.append(img, title, footerCard)
    divCard.appendChild(card)
    rowAddCart.appendChild(divCard)
    return book
}
const removeToCart = (bookToRemove)=> {
    arrayCardInCart = arrayCardInCart.filter(book => book.title != bookToRemove.title)
}

emptyBtn.addEventListener("click", ()=> {
    rowAddCart.innerHTML = ""
})

const calculateCartItemsLength = () => {
      countItemsP.innerText = `Items in your cart: ${arrayCardInCart.length}`  
}

const removeRedBorder = ()=> {
     

    const cardRed = firstRow.querySelector(".card.change-color")
    cardRed.classList.remove("change-color")

    

}


