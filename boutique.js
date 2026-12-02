(function(){
  var dialog=document.querySelector("#cart-dialog");
  var cartItems=document.querySelector("#cart-items");
  var cartCount=document.querySelector("#cart-count");
  var total=document.querySelector("#cart-total");
  var checkout=document.querySelector("#checkout");
  var message=document.querySelector("#cart-message");
  var cart={};
  var money=new Intl.NumberFormat("fr-FR",{style:"currency",currency:"EUR"});

  function renderCart(){
    var entries=Object.keys(cart).map(function(id){return cart[id]});
    var count=entries.reduce(function(sum,item){return sum+item.quantity},0);
    var amount=entries.reduce(function(sum,item){return sum+item.price*item.quantity},0);
    cartCount.textContent=count;
    total.textContent=money.format(amount);
    checkout.disabled=count===0;

    if(!entries.length){
      cartItems.innerHTML='<p class="empty-cart">Votre panier est vide pour le moment.</p>';
      return;
    }

    cartItems.innerHTML="";
    entries.forEach(function(item){
      var row=document.createElement("div");
      row.className="cart-item";
      var details=document.createElement("div");
      var name=document.createElement("div");
      name.className="cart-item-name";
      name.textContent=item.name;
      var controls=document.createElement("div");
      controls.className="cart-item-controls";
      var minus=document.createElement("button");
      minus.className="quantity-button";
      minus.type="button";
      minus.textContent="−";
      minus.setAttribute("aria-label","Retirer un "+item.name);
      minus.addEventListener("click",function(){changeQuantity(item.id,-1)});
      var quantity=document.createElement("span");
      quantity.textContent="Qté : "+item.quantity;
      var plus=document.createElement("button");
      plus.className="quantity-button";
      plus.type="button";
      plus.textContent="+";
      plus.setAttribute("aria-label","Ajouter un "+item.name);
      plus.addEventListener("click",function(){changeQuantity(item.id,1)});
      controls.append(minus,quantity,plus);
      details.append(name,controls);
      var price=document.createElement("span");
      price.className="cart-item-price";
      price.textContent=money.format(item.price*item.quantity);
      row.append(details,price);
      cartItems.append(row);
    });
  }

  function changeQuantity(id,amount){
    if(!cart[id])return;
    cart[id].quantity+=amount;
    if(cart[id].quantity<=0)delete cart[id];
    renderCart();
  }

  document.querySelectorAll(".add-button").forEach(function(button){
    button.addEventListener("click",function(){
      var id=button.dataset.id;
      if(!cart[id]){
        cart[id]={id:id,name:button.dataset.name,price:Number(button.dataset.price),quantity:0};
      }
      cart[id].quantity++;
      message.textContent="Démo uniquement : aucun paiement réel.";
      renderCart();
      button.textContent="Ajouté au panier ✓";
      window.setTimeout(function(){button.textContent="Ajouter au panier"},1400);
    });
  });

  document.querySelector("#open-cart").addEventListener("click",function(){dialog.showModal()});
  document.querySelector("#close-cart").addEventListener("click",function(){dialog.close()});
  checkout.addEventListener("click",function(){
    message.textContent="Merci ! Ceci est une démonstration : aucune commande ni aucun paiement n’a été effectué.";
  });
  renderCart();
})();
