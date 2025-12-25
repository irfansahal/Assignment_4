// function showPopup(){
//     document.getElementById("popup").style.display="block";
//     let content = document.querySelector(".content");
//     content.classList.add("blur");
        
    // 
 //  }
   function hidePopup(){
    document.getElementById("FoodDetails").style.display="none";
    document.getElementById("FoodDetails2").style.display="none";
     let content = document.querySelector(".content");
    content.classList.remove("blur");
   }
//  ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//    async function getFoodItems(e) {
   

//      
//       console.log(data+"rice");
      
//       document.getElementById("Fooditem").innerHTML = `<p>hello</p>`;
//     // document.getElementById('APIdata').innerHTML = foodAPI.map((food)=>
//     //   `<li>${food}</li>` 
      
//     // ).join();

//     // console.log(foodAPI+"egg");
//     //   console.log(food);
    
//     document.getElementById

//     // document.getElementById('APIdata').innerHTML = foodAPI.map((food)=>
//     //    `<li> console.log(${food.egg});</li>`);
       
       

//    }
//    getFoodItems()
 
  

  let FoodData = [];

async function getFoodItem(){
   document.getElementById("food_item").innerHTML = `<div class="w-12 h-12 border border-8 border-amber-400 border-l-transparent animate-spin mb-4 rounded-full">

</div>
`;
    const foodAPI = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
    const response = await fetch(foodAPI);
    const data =  await response.json();
     console.log(data.meals);
    // FoodData = data.meals;
      
  //   let short = ''
  //   data.meals.map((detal)=>{
  //    let splitDetails = detal.strInstructions.split(" ");
  //   let short2 = splitDetails.slice(0, 0).join("");
  //    short = short2
  //   })
  //  console.log(short);
     FoodData = data.meals.filter((item)=>{
      if(item){
        return item;
      }
     })
    console.log(FoodData);
    
    document.getElementById("food_item").innerHTML = FoodData.map((item, arr, Arr)=>   
        `  <div class=" w-[300px] shadow-xl/30 rounded-b-lg py-3 " >
     <img src=${item.strMealThumb} class="w-[300px] h-[200px] rounded-t-lg ">
        <h2 class="text-2xl font-bold py-3 px-2 pl-5">${item.strMeal}</h2>
        <p class="px-4 text-[15px]">${item.strInstructions.split("").slice(0,50).join("")}</p>
        <button onclick="showPopup(${arr})" class="W-[550px]  bg-amber-400 py-3 px-4 ml-40 mt-5  rounded-lg text-amber-50">VIEW DETAILS</button>
      </div>
`    
    ).join("")



    
} 
getFoodItem()


// function getConsole(){
//   console.log(FoodData);
// }


// getFoodItem().then(() => {
//   getConsole() // ✔ safe
// });

 function showPopup(index){
  
    document.getElementById("FoodDetails").style.display="block";
    let content = document.querySelector(".content");
    content.classList.add("blur");
    

   
   

    document.getElementById("FoodDetails").innerHTML = `
     <div class="w-[330px] sm:w-[550px] md:w-[650px] lg:w-[900px] h-[90vh] md:h-[600px] flex flex-col items-center justify-center    shadow-xl/30 bottom-0 right-65 popup bg-amber-50 rounded-lg   " >
       <div class="w-[310px] sm:w-[540px] md:w-[640px] lg:w-[880px] h-[80%] md:h-[80%] ml-0.5 mb-5 p-5 shadow-xl rounded-lg relative overflow-auto">
         <img src=${FoodData[index].strMealThumb} class="w-[310px] h-[200px] sm:w-[400px] md:w-[500px] md:w-[480px] sm:h-[300px] rounded-lg sm:ml-10 md:ml-15 lg:ml-33 xl:ml-43">
        <h2 class="text-[20px] font-bold pt-3 px-6">${FoodData[index].strMeal}</h2>
        <p class="px-5 text-[12px]">${FoodData[index].strInstructions}</p>
      </div>  
         <button onclick="hidePopup()"  class="W-[550px]  bg-amber-400 py-3 px-4 absolute bottom-[8px] right-[20px]  mt-5 mb-0 rounded-lg text-amber-50">GO TO BACK</button>

       </div>  
   `
    console.log(index);
    
    
   }

// async function showPopup(index){
  
//     document.getElementById("FoodDetails").style.display="block";
//     let content = document.querySelector(".content");
//     content.classList.add("blur");
    
//    const foodAPI = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
//    const response = await fetch(foodAPI);
//    const data =  await response.json();
//    console.log(data.meals[index].strMeal);
//    console.log(data.meals[index].idMeal);

   
   

//     document.getElementById("FoodDetails").innerHTML = `
//      <div class="w-[330px] sm:w-[550px] md:w-[650px] lg:w-[900px] h-[90vh] md:h-[600px] flex flex-col items-center justify-center    shadow-xl/30 bottom-0 right-65 popup bg-amber-50 rounded-lg   " >
//        <div class="w-[310px] sm:w-[540px] md:w-[640px] lg:w-[880px] h-[80%] md:h-[80%] ml-0.5 mb-5 p-5 shadow-xl rounded-lg relative overflow-auto">
//          <img src=${data.meals[index].strMealThumb} class="w-[310px] h-[200px] sm:w-[400px] md:w-[500px] md:w-[480px] sm:h-[300px] rounded-lg sm:ml-10 md:ml-15 lg:ml-33 xl:ml-43">
//         <h2 class="text-[20px] font-bold pt-3 px-6">${data.meals[index].strMeal}</h2>
//         <p class="px-5 text-[12px]">${data.meals[index].strInstructions}</p>
//          <button onclick="hidePopup()"  class="W-[550px]  bg-amber-400 py-3 px-4 absolute bottom-[8px] right-[20px]  mt-5 mb-0 rounded-lg text-amber-50">GO TO BACK</button>

//       </div>    
//        </div>  
//    `
//     console.log(index);
    
    
//    }

/** upto scroll */

let scrollBtn = document.getElementById("scroll_btn");
console.log(scrollBtn);

window.onscroll = function(){
  document.documentElement.scrollHeight
  if(document.documentElement.scrollTop > 300){
    scrollBtn.style.cssText = "opacity:1;visibility:visible";
  }else {
     scrollBtn.style.cssText = "opacity:0;visibility:none";
    // scrollBtn.classList.add("opacity-0 visibility invisible")
  }
}
scrollBtn.addEventListener("click", function(){
  document.documentElement.scrollTop = 0;
})

// input section 

// const myInput = document.getElementById("myInput");

// myInput.addEventListener("input",function(e){
//   const keyValue = e.target.value;
//   render( keyValue)
// });

// async function render(keyValue){
// const foodAPI = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
//    const response = await fetch(foodAPI);
//    const data =  await response.json();

//     let listItem = [];
//     getInputItem( keyValue ){
//       listItem +=  data.meals.map((item)=>
//       `
    //      <div class=" w-[300px] shadow-xl/30 rounded-b-lg py-3 " >
    //  <img src=${item.strMealThumb} class="w-[300px] h-[200px] rounded-t-lg ">
    //     <h2 class="text-2xl font-bold py-3 px-2 pl-5">${item.strMeal}</h2>
    //     <p class="px-4 text-[15px]">${item.strInstructions.split("").slice(0,50).join("")}</p>
    //     <button onclick="showPopup(${arr})" class="W-[550px]  bg-amber-400 py-3 px-4 ml-40 mt-5  rounded-lg text-amber-50">VIEW DETAILS</button>
    //   </div>
//       `
      
//       ).join("");
    
// }}

// function getInputItem( nema ){

// }


const myInput = document.getElementById("myInput");

const solid_input = document.getElementById("solid_input");
console.log(solid_input.value);
const mySubmit = document.getElementById("mySubmit"); 
console.log(mySubmit);


let filteredMeals = [];

mySubmit.addEventListener("click", function(){

  console.log("hello");

    document.getElementById("food_item").style.cssText = "display: none;"
  let userInput = solid_input.value;
  
  
   console.log(userInput);
    

     async function getuserIput() {
    document.getElementById("food_item2").innerHTML = `<div class="w-12 h-12 border border-8 border-amber-400 border-l-transparent animate-spin mb-4 rounded-full">`;

    const foodAPI = `https://www.themealdb.com/api/json/v1/1/search.php?s=${solid_input.value}`;
    const response = await fetch(foodAPI);
    const data = await response.json();
    console.log(data);
    

    if(data.meals==null){
      console.log('nulll  nulll nulll');
      document.getElementById("no_iten_found").style.cssText = "display: block;"
    document.getElementById("food_item2").innerHTML = ``;

      return;
      
    }else{
      document.getElementById("no_iten_found").style.cssText = "display: none;"

    }

    
   
    filteredMeals  =  data.meals.filter((item)=>{
   if(item.strMeal.toLowerCase().includes(userInput.toLowerCase())){
    console.log(item.strMeal);
    console.log("Emty");
    
    return item.strMeal
 
   }else {
    
    console.log("no data found");
    
   }

   
  })
 
    
     

   document.getElementById("food_item2").innerHTML = filteredMeals.map((item, err, arr)=>
  ` 
   <div class=" w-[300px] shadow-xl/30 rounded-b-lg py-3 " >
   <img src=${item.strMealThumb} class="w-[300px] h-[200px] rounded-t-lg ">
       <h2 class="text-2xl font-bold py-3 px-2 pl-5">${item.strMeal}</h2>
      <p class="px-4  text-[15px]">${item.strInstructions.split("").slice(0,50).join("")}</p>
      <button onclick="showPopup2(${err})" class="W-[550px]  bg-amber-400 py-3 px-4 ml-40 mt-5  rounded-lg text-amber-50">VIEW DETAILS</button>
     </div>
   
   `).join("")
   
 



}
     getuserIput();

       
       })  
 

       function showPopup2(index){
    console.log(index);
    
    document.getElementById("FoodDetails2").style.display="block";
    let content = document.querySelector(".content");
    content.classList.add("blur");
    
   
   
   

    document.getElementById("FoodDetails2").innerHTML = `
     <div class="w-[330px] sm:w-[550px] md:w-[650px] lg:w-[900px] h-[90vh] md:h-[600px] flex flex-col items-center justify-center    shadow-xl/30 bottom-0 right-65 popup bg-amber-50 rounded-lg   " >
       <div class="w-[310px] sm:w-[540px] md:w-[640px] lg:w-[880px] h-[80%] md:h-[80%] ml-0.5 mb-5 p-5 shadow-xl rounded-lg relative overflow-auto">
         <img src=${filteredMeals[index].strMealThumb} class="w-[310px] h-[200px] sm:w-[400px] md:w-[500px] md:w-[480px] sm:h-[300px] rounded-lg sm:ml-10 md:ml-15 lg:ml-33 xl:ml-43">
        <h2 class="text-[20px] font-bold pt-3 px-6">${filteredMeals[index].strMeal}</h2>
        <p class="px-5 text-[12px]">${filteredMeals[index].strInstructions}</p>
         
      </div>  
      <button onclick="hidePopup()"  class="W-[550px]  bg-amber-400 py-3 px-4 absolute bottom-[8px] right-[20px]  mt-5 mb-0 rounded-lg text-amber-50">GO TO BACK</button>
  
       </div>  
   `
    console.log(index);
    
    
   }
          
       
  // async function showPopup2(index){
  //   console.log(index);
    
  //   document.getElementById("FoodDetails2").style.display="block";
  //   let content = document.querySelector(".content");
  //   content.classList.add("blur");
    
  //  const foodAPI = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
  //  const response = await fetch(foodAPI);
  //  const data =  await response.json();
  //  console.log(data.meals[index].strMeal);
  //  console.log(data.meals[index].idMeal);

   
   

  //   document.getElementById("FoodDetails2").innerHTML = `
  //    <div class="w-[330px] sm:w-[550px] md:w-[650px] lg:w-[900px] h-[90vh] md:h-[600px] flex flex-col items-center justify-center    shadow-xl/30 bottom-0 right-65 popup bg-amber-50 rounded-lg   " >
  //      <div class="w-[310px] sm:w-[540px] md:w-[640px] lg:w-[880px] h-[80%] md:h-[80%] ml-0.5 mb-5 p-5 shadow-xl rounded-lg relative overflow-auto">
  //        <img src=${data.meals[index].strMealThumb} class="w-[310px] h-[200px] sm:w-[400px] md:w-[500px] md:w-[480px] sm:h-[300px] rounded-lg sm:ml-10 md:ml-15 lg:ml-33 xl:ml-43">
  //       <h2 class="text-[20px] font-bold pt-3 px-6">${data.meals[index].strMeal}</h2>
  //       <p class="px-5 text-[12px]">${data.meals[index].strInstructions}</p>
         
  //     </div>  
  //     <button onclick="hidePopup()"  class="W-[550px]  bg-amber-400 py-3 px-4 absolute bottom-[8px] right-[20px]  mt-5 mb-0 rounded-lg text-amber-50">GO TO BACK</button>
  
  //      </div>  
  //  `
  //   console.log(index);
    
    
  //  }


  









   










 
// async function getSimillerInut( itemName ){
//    const foodAPI = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';
//    const response = await fetch(foodAPI);
//    const data = await response.json(); 
   
//    const currentItems = data.meals.filter(items => {
//     console.log(items);
    
//         if ( itemName === undefined ) {
//           return true
//         }else{
          
//           return  items.strMeal.includes(itemName); 
//         }
//    })
//    console.log(currentItems);

//    return currentItems;
   
//   }

// function itemsRender(userItem){
//   console.log(getSimillerInut(userItem));
  
//   let next = getSimillerInut(userItem);
   


//  document.getElementById("food_item").style.cssText = "visibility: hidden"
//  document.getElementById("food_item2").innerHTML = next.meals.map((item)=>
// `
//     <div class=" w-[300px] shadow-xl/30 rounded-b-lg py-3 " >
//      <img src="card.jpg" ="text-2xl font-bold py-3 px-2 pl-5">
//            <h2>${item.strMeal}</h2>
//         <p class="px-4 text-[15px]">You Are My Besty</p>
//         <button onclick="showPopup()" class="W-[550px]  bg-amber-400 py-3 px-4 ml-40 mt-5  rounded-lg text-amber-50">VIEW DETAILS</button>
//       </div>
    
//     `
// ).join("");
 
// let emty = document.getElementById("food_item2");
// console.log(emty );


// }




// myInput.addEventListener("input" ,function(e){
//  const userItem =  e.target.value;
//    itemsRender(userItem);   
// })


//,items.strMeal ,items.strInstructions;