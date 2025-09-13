const URL = 'https://api.freeapi.app/api/v1/public/quotes/quote/random'

async function fetchQuote() {
    const response = await fetch(URL)
    const data = await response.json()
    return data
}

const quoteContainer = document.getElementById("quote-container")
const newQuoteBtn = document.getElementById("new-quote-btn")
const copyBtn = document.getElementById("copy-btn")
const shareBtn = document.getElementById("share-btn")

let quote = undefined
let author = undefined

async function addNewQuote() {
    const result = await fetchQuote()

    if (result.statusCode === 200) {
        quote = result.data.content
        author = result.data.author

        const quoteSpan = document.createElement('span')
        quoteSpan.innerText = quote
        quoteSpan.id = "quote"
        const brTag = document.createElement('br')
        quoteSpan.appendChild(brTag)

        const authorSpan = document.createElement('span')
        authorSpan.innerText = author
        authorSpan.id = "author"

        quoteContainer.innerHTML = ""
        quoteContainer.appendChild(quoteSpan)
        quoteContainer.appendChild(authorSpan)
    }
    else {
        console.error("Unable to fetch quote due to error: ", result.message)
    }
}

window.addEventListener('load', addNewQuote)

newQuoteBtn.addEventListener('click', addNewQuote)

copyBtn.addEventListener('click', () => {
    navigator.clipboard
        .writeText(quote)
        .then(() => {
            const imgTag = document.getElementById('copy-img')
            imgTag.src = "./tick.png"

            setTimeout(() => {
                imgTag.src = "./paste.png"
            }, 2 * 1000)
        })
        .catch((err) => {
            alert("Failed to copy quote due to some internal error")
            console.error("Copy to clipboard failed due to error: " ,err)
    })
})

shareBtn.addEventListener('click', () => {
    if(!quote) return

    const tweetText = `${quote} - ${author}`
    const tweetURL = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}` //Creating new URL

    window.open(tweetURL, "_blank")
})