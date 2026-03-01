document.querySelector('button').addEventListener('click', getQuote)

function getQuote() {
    fetch('https://ron-swanson-quotes.herokuapp.com/v2/quotes')
        .then(res => res.json())
        .then(data => {
            document.querySelector('h2').innerText = `"${data[0]}"`
        })
        .catch(err => console.log(`error ${err}`))
}