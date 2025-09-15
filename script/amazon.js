const productArea = document.querySelector(".product-area");

let producthtml = "";
products.forEach((product)=>{
     producthtml += `<div class="product-card">
               <div class="product-img">
                    <img src="${product.image}" class="product-img-src">
                    
               </div>
                 <div class="product-name">${product.name}</div>
               <div class="rating">
                  <img src="images/ratings/rating-${product.rating.stars*10}.png">
                  <span class="rating-man">${product.rating.count}</span>

               </div>
               <div class="product-price">$${(product.priceCents/100).toFixed(2,0)}</div>
               <select name="order-quantity" class="product-order-quantity">
                  <option>1</option>
                  <option>1</option>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5</option>
                  <option>6</option>
                  
               </select>
               <div class="product-spacer"></div>
               <div class="added-to-cart">
              <img src="images/icons/checkmark.png">
              Added
              </div>
               <button class="product-order-btn">Add to cart</button>

            </div>`;
})
productArea.innerHTML=producthtml;
