let grid1 = document.getElementById("produits")
let grid2 = document.getElementById("grid2")
let products = JSON.parse(localStorage.getItem("products")) 

async function load(){
    const response = await fetch("products.json")
    if(!response.ok) throw new Error ("erreur interne")
    const data = await response.json()
    console.log(data)
    localStorage.setItem("products", JSON.stringify(data))
    

    products.produitsPhares.forEach((e) => {
        let card = document.createElement("div")
        card.classList.add("card")
        card.style.cursor = "pointer"
        
        // Ajouter l'event listener pour rediriger vers la page de détail
        card.addEventListener("click", function(event) {
            // Ne pas rediriger si on clique sur le bouton
            if (event.target.tagName !== 'BUTTON' && !event.target.closest('button')) {
                window.location.href = `product-detail.html?id=${e.id}&type=phare`
            }
        })
        
        let card_image = document.createElement("div")
        card_image.classList.add("card-image")
        card_image.innerHTML = `<img src="${e.image}"/>`
        card.appendChild(card_image)
        let span = document.createElement("span")
        span.classList.add("price-badge")
        span.innerText = `${e.prix}`
        card.appendChild(span)
        let card_content = document.createElement("div")
        card_content.classList.add("card-content")
        card_content.innerHTML = `<h3>${e.titre}</h3>
                                  <p>${e.description}</p>
                                `
        card.appendChild(card_content)
        let button = document.createElement("button")
        button.innerHTML = `🛒 add to cart`
        button.addEventListener("click", function(event) {
            event.stopPropagation() // Empêcher la propagation du click
            // Logique d'ajout au panier ici si nécessaire
        })
        card_content.appendChild(button)
        grid1.appendChild(card)
    });

    products.offresSpeciales.forEach((e) => {
        let card = document.createElement("div")
        card.classList.add("card")
        card.style.cursor = "pointer"
        
        // Ajouter l'event listener pour rediriger vers la page de détail
        card.addEventListener("click", function(event) {
            // Ne pas rediriger si on clique sur le bouton
            if (event.target.tagName !== 'BUTTON' && !event.target.closest('button')) {
                window.location.href = `product-detail.html?id=${e.id}&type=special`
            }
        })
        
        let card_image = document.createElement("div")
        card_image.classList.add("card-image")
        card_image.innerHTML = `<img src="${e.image}"/>`
        card.appendChild(card_image)
        
        // Badge de réduction
        if (e.reduction) {
            let reducSpan = document.createElement("span")
            reducSpan.classList.add("reduc")
            reducSpan.innerText = `${e.reduction}`
            card.appendChild(reducSpan)
        }
        
        let span = document.createElement("span")
        span.classList.add("price-badge")
        span.innerText = `${e.prix}`
        card.appendChild(span)
        let card_content = document.createElement("div")
        card_content.classList.add("card-content")
        
        // Prix original si disponible
        if (e.prixOriginal) {
            let span1 = document.createElement("span")
            span1.classList.add("old-price")
            let del = document.createElement("del")
            del.classList.add("old")
            del.innerText = `${e.prixOriginal}`
            span1.appendChild(del)
            card_content.appendChild(span1)
        }
        
        card_content.innerHTML += `<h3>${e.titre}</h3>
                                  <p>${e.description}</p>
                                `
        card.appendChild(card_content)
        let button = document.createElement("button")
        button.innerHTML = `🛒 add to cart`
        button.addEventListener("click", function(event) {
            event.stopPropagation() // Empêcher la propagation du click
            // Logique d'ajout au panier ici si nécessaire
        })
        card_content.appendChild(button)
        grid2.appendChild(card)
    })
}

load()