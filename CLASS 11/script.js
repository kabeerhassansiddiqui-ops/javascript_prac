//--------------------------get attribute----------------------------
// let div = document.querySelector('#google');
// alert(div.getAttribute('href'));

// show = () => {
//     let product = document.querySelector('img')
//     alert('PRICE: ' + product.getAttribute('price') + '\n BRAND: ' + product.getAttribute('brand'));

// }
// let para = document.querySelector("see");
// console.log(para.getAttribute("width"));
// para.setAttribute("width", "600px");
// console.log(para.getAttribute("width"));

// //--------------------------set attribute----------------------------
// let next = false;
// show = () => {
//     let product = document.querySelector('img');
//     // product.setAttribute("src", "best-waterproof-watches-lead-1658329410-jpg.webp");
//     if(next === false){
//         next = true;
//         product.setAttribute("src", "best-waterproof-watches-lead-1658329410-jpg.webp");
//     }else{
//         next = false;
//         product.setAttribute("src", "beautiful-luxury-mens-gold-watch-600w-2311553491.webp");
//     }
// }
// //--------------------------get and set attribute using event handling----------------------------
// let userDiv = document.getElementById("userCard");
// let button = document.getElementById("showData");

// // Button click par data getAttribute read karna 
// button.addEventListener("click", () => {
//     // getAttribute() se read karna
//     let userId = userDiv.getAttribute("data-user");
//     let userRole = userDiv.getAttribute("data-role");

//     alert("User ID:" + userId + "\nRole: " + userRole);
// });
// // setAttribute() se update karna
// // userDiv.setAttribute("data-role", "super-admin");

// //--------------------------Insert Element----------------------------
// let btn2 = document.querySelector("#insert");
// btn2.addEventListener("click", () => {
    
//     let para = document.createElement('p');
//     para.innerHTML = 'The brand of this watch is Rolex.';
//     // let btn = document.querySelector('img')
//     btn2.before(para);
//     // btn2.append(para);
//     // btn2.prepend(para);
//     // btn2.after(para);
// })
//--------------------------ADD CLASS----------------------------
// 

console.log(document.body.classList);
document.querySelector("#see").classList.add("myclass");
console.log(document.querySelector("#see").classList);

let btn = document.querySelector("#btn2");
let body = document.querySelector('body');
let mood = false;

btn.addEventListener('click', () => {
    if (mood === false) {
        mood = true;
        body.classList.add("newclass");
    } else {
        mood = false;
        body.classList.remove('newclass');
    }
});

