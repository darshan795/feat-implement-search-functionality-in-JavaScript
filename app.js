//the thing i have to create is thatc

// const { render } = require("ejs");

//creating a  render function..
const restaurants = [

{
name: "Barista Coffee",
category: "Cafe, Coffee, Fast Food",
location: "Model Town, Ludhiana",
rating: 4.2,
price: "₹900 for two",
distance: "7.5 Km",
image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
},

{
name: "Spice Junction",
category: "North Indian, Mughlai",
location: "Civil Lines, Ludhiana",
rating: 4.5,
price: "₹1200 for two",
distance: "3.2 Km",
image: "https://images.unsplash.com/photo-1600891964092-4316c288032e"
},

{
name: "Burger Barn",
category: "Burgers, Fast Food",
location: "Sarabha Nagar, Ludhiana",
rating: 4.0,
price: "₹700 for two",
distance: "2.8 Km",
image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
},

{
name: "Pizza Planet",
category: "Pizza, Italian",
location: "Ferozepur Road, Ludhiana",
rating: 4.3,
price: "₹1000 for two",
distance: "5.1 Km",
image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65"
},

{
name: "Green Leaf",
category: "Healthy Food, Salads",
location: "Model Town, Ludhiana",
rating: 4.1,
price: "₹850 for two",
distance: "4.0 Km",
image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
},

{
name: "Urban Tadka",
category: "North Indian, Chinese",
location: "Pakhowal Road, Ludhiana",
rating: 4.4,
price: "₹1100 for two",
distance: "6.3 Km",
image: "https://images.unsplash.com/photo-1605478906891-9c6d0c1b6d19"
},

{
name: "Coffee Stories",
category: "Cafe, Bakery",
location: "Ghumar Mandi, Ludhiana",
rating: 4.6,
price: "₹950 for two",
distance: "3.7 Km",
image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
},

{
name: "The Hungry Fork",
category: "Continental, Fast Food",
location: "South City, Ludhiana",
rating: 4.0,
price: "₹1050 for two",
distance: "8.2 Km",
image: "https://images.unsplash.com/photo-1555992336-03a23c7b20ee"
}]


const main=document.querySelector(".main");
console.log(main);

let renderCards=(data)=>{
    main.innerHTML=""
    for(let i=0;i<data.length;i++){
        main.innerHTML+=`
        <div class="card">
            <div class="image">
                <img src="${data[i].image}">

            </div>
            <div class="card-footer">
                <div class="address">
                    <span><h3>${data[i].name}</h3></span>
                    <span>${data[i].category}</span>
                    <span>${data[i].location}</span>


                </div>
                <div class="cost">
                    <span><button>${data[i].rating}<i class="fa-solid fa-star"></i></button></span>
                    <span>${data[i].price}</span>
                    <span>${data[i].distance}</span>

                </div>


            </div>

        </div>
        
        
        
        `
    


    }

}


renderCards(restaurants);
// renderCards(restaurants);    

//now the logic is to add the input or search option in the  navbar
//here the   main logic is used to apply the searching through the input  box and then apply the filter property.. okay man
let searchIn=document.querySelector("#search");
console.log(searchIn);
console.log(searchIn.value);

searchIn.addEventListener("input",()=>{
    console.log(searchIn.value);
    let input=searchIn.value.toLowerCase();
    let filtered=restaurants.filter((ele)=>{
        let result=ele.name.toLowerCase();
          if(result.includes(input)){
            return ele;
          }

    

    })
    renderCards(filtered);

    


})
