// Incrementer les produits avec le bouton +
// appel
const plus = Array.from(document.getElementsByClassName("fa-plus-circle"));
for (let btn of plus){
    btn.addEventListener("click", function () {
        btn.nextElementSibling.innerHTML++;
         // mise à jour des prix
        totalprice();
        majCartCount();
    });
    
}

// Decrementer les produits avec le bouton - jusqu'à 0 et supression
// appel
const moins = Array.from(document.getElementsByClassName("fa-minus-circle"));
for (let btn of moins) {
    btn.addEventListener("click", function () {
         let quantity = btn.previousElementSibling;
        if (btn.previousElementSibling.innerHTML > 0)
            btn.previousElementSibling.innerHTML--;

//  supression
        if (parseInt(quantity.innerHTML) === 0) {
            btn.closest(".card").remove();
        }
        // mise à jour des prix
        totalprice();
        majCartCount();
    });
}

// appel
const trash = Array.from(document.getElementsByClassName("fa-trash-alt")); 
const card = Array.from(document.getElementsByClassName("card"))

for (let i in trash)
trash[i].addEventListener("click", function () {
    card[i].remove()
     // mise à jour des prix
    totalprice();
    majCartCount();

})

// appel
const heart = Array.from(document.getElementsByClassName("fa-heart"));
// console.log(heart)

for (let i = 0; i < heart.length; i++){
    heart[i].addEventListener("click", function () {
        if(heart[i].style.color === "red") {
            heart[i].style.color = "black";
        } else{
            heart[i].style.color = "red";
        }
    });
}

function totalprice() {
    // appel
    const unitprice = Array.from(document.getElementsByClassName("unit-price")
);
// appel
const quantity = Array.from(document.getElementsByClassName("quantity"));
let total = 0
for (let i in quantity) {
    total += parseFloat(quantity[i].innerHTML) * parseFloat(unitprice[i].innerHTML);

}
document.querySelector(".total").textContent = total + " TND ";
}



function majCartCount(){
    const quantity = Array.from(document.getElementsByClassName("quantity"))

    let count = 0;

    for (let q of quantity) {
        count += parseInt(q.innerHTML);

    }
    document.getElementById("cart-count").textContent = count;
}

totalprice();
majCartCount();