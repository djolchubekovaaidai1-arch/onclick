

const buttons = document.querySelectorAll("button")
console.log (buttons)
buttons[0].onclick = function () {
    document.body.style.backgroundColor= "red"
}
buttons[1].onclick = function () {
    document.body.style.backgroundColor= "yellow"
}
buttons[2].onclick = function () {
    document.body.style.backgroundColor= "green"
}

const blackIphone = "https://tap.kg/media/products/2182/JXEYTAAXCZRXO7N.JPEG"
const whiteIphone = "https://www.top10mobileshop.com/images/top10mobiles.com/product/2024/05/894780300202405020929.jpg"
const blueIphone = "https://assets.kogan.com/files/external/2024/Apple/iPhone_15/updated/KHIP15128BLU_1N.jpg?auto=webp&bg-color=fff&canvas=1200%2C800&dpr=1&enable=upscale&fit=bounds&height=800&quality=90&width=1200"
const pinkIphone = "https://m.media-amazon.com/images/I/51cWm-u5u0L.jpg_BO30,255,255,255_UF900,850_SR1910,1000,0,C_QL100_.jpg"
const greenIphone = "https://asiastore.kg/image/cache/catalog/iphone/iphone15/1515%2B/iphone15/green/iphone15green1-1200x1200.jpg"

const colorBtns = document.querySelectorAll(".color")
const img = document.querySelector("img")

colorBtns[4].onclick = function () {
    img.src = greenIphone 
}
colorBtns[3].onclick = function () {
    img.src = blueIphone 
}
colorBtns[2].onclick = function () {
    img.src = blackIphone 
}
colorBtns[1].onclick = function () {
    img.src = whiteIphone 
}
colorBtns[0].onclick = function () {
    img.src = pinkIphone 
}

const poster = document.querySelector(".poster")
const thumbs = document.querySelectorAll(".thumb")

thumbs.forEach(t => {
    t.onclick = () => {
        const bigImg = t.getAttribute("data-big")
        poster.src = bigImg

        // подсветка активной мини-карточки
        thumbs.forEach(x => x.classList.remove("active"))
        t.classList.add("active")
    }
})

