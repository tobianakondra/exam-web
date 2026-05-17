let products = JSON.parse(localStorage.getItem("products"))

console.log(products)
let grid = document.getElementById("products-grid")

grid.innerHTML = products.produitsPhares.map(produit => 
    `<div class="product-card" data-category="accessoire">
                    <div class="product-image">
                        <img src="${produit.image}" alt="${produit.titre}">
                        <span class="price-badge">${produit.prix}</span>
                    </div>
                    <div class="product-info">
                        <span class="product-category">${produit.categorie}</span>
                        <h3 class="product-name">${produit.titre}</h3>
                        <p class="product-description">${produit.description}</p>
                        <div class="product-price">${produit.prix}</div>
                        <a href="product-detail.html?id=${produit.id}&type=phare" class="product-link">Voir détails</a>
                    </div>
                </div>`
).join("")
+
products.offresSpeciales.map(produit => `
        <div class="product-card special-offer" data-category="pack">
                    <div class="product-image">
                        <img src="${produit.image}" alt="${produit.titre}">
                        <span class="discount-badge">${produit.reduction}</span>
                        <span class="price-badge">${produit.prix}</span>
                    </div>
                    <div class="product-info">
                        <span class="product-category">${produit.categorie}</span>
                        <h3 class="product-name">${produit.titre}</h3>
                        <p class="product-description">${produit.description}</p>
                        <div class="product-price">
                            <span class="current-price">${produit.prix}</span>
                            <span class="old-price"><del>${produit.prixOriginal}</del></span>
                        </div>
                        <a href="product-detail.html?id=${produit.id}&type=special" class="product-link">Voir détails</a>
                    </div>
             </div>
    `).join("")

let search = document.getElementById("product-search")
search.addEventListener("input", (e) => {
    const word = e.target.value.toLowerCase()
    let results = products.produitsPhares.filter(produit => produit.titre.toLowerCase().includes(word)) || products.offresSpeciales.filter(a => a.titre.toLowerCase().includes(word))
    function display(table = results ){
        grid.innerHTML = ""
        results.map(e => {
            let product_card = document.createElement("product-card")
            product_card.classList.add("product-card")
            product_card.innerHTML = `
                <div class="product-image">
                        <img src="${e.image}" alt="${e.titre}">
                        <span class="discount-badge">${e.reduction}</span>
                        <span class="price-badge">${e.prix}</span>
                    </div>
                    <div class="product-info">
                        <span class="product-category">${e.categorie}</span>
                        <h3 class="product-name">${e.titre}</h3>
                        <p class="product-description">${e.description}</p>
                        <div class="product-price">
                            <span class="current-price">${e.prix}</span>
                            <span class="old-price"><del>${e.prixOriginal}</del></span>
                        </div>
                        <a href="product-detail.html?id=${e.id}&type=special" class="product-link">Voir détails</a>
                    </div>
            `
            grid.appendChild(product_card)
        })
    }
    display(results)
})


