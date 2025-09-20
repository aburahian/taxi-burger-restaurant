let cart=[]
let total=0;

const loadCategories=()=>{
    fetch(" https://taxi-kitchen-api.vercel.app/api/v1/categories")
    .then(res=>res.json())
    .then(data=>displayCategories(data.categories))
    
}
const displayCategories=(categories)=>{
    const categoryContainer=document.getElementById("category-container")
    categoryContainer.innerHTML=""
    categories.map(category => {
    const newDiv=document.createElement("div")
     newDiv.innerHTML=`
            <button onclick="loadFood(${category.id})" class="btn btn-block shadow btn-category">
            <img
              src="${category.categoryImg}"
              alt=""
              class="w-10"
            />${category.categoryName}
          </button>
        `
        categoryContainer.append(newDiv)
    });
}
const loadFood=(id)=>{
   console.log(id);
   const url=` https://taxi-kitchen-api.vercel.app/api/v1/categories/${id}`
   fetch(url)
   .then(res=>res.json())
   .then(data=>displayFood(data.foods))
}
const displayFood=(foods)=>{
    const foodContainer=document.getElementById("food-container")
    foodContainer.innerHTML=""
    foods.map(food=>{
        
        const newDiv=document.createElement("div")
        newDiv.innerHTML=`
        
                <div class="p-5 bg-white flex gap-3 shadow rounded-xl">
            <div class="img flex-1">
              <img
                src="${food.foodImg}"
                alt=""
                class="w-[160px] rounded-xl h-[160px] object-cover"
              />
            </div>
            <div class="flex-2">
              <h1 class="text-xl font-bold">
                ${food.title}
              </h1>

              <div class="badge badge-warning">${food.category}</div>

              <div class="divider divider-end">
                <h2 class="text-yellow-600 font-semibold">
                  $ <span class="price">${food.price}</span> BDT
                </h2>
              </div>

              <button onclick="loadFoodForCart(${food.id})" class="btn btn-warning">
                <i class="fa-solid fa-square-plus"></i>
                Add This Item
              </button>
            </div>
          </div>
        
        `
        foodContainer.append(newDiv)
    })
}
const loadRandomFood=()=>{
    const url= "https://taxi-kitchen-api.vercel.app/api/v1/foods/random"
    fetch(url)
    .then(res=>res.json())
    .then(data=>displayFood(data.foods))
}

const loadFoodForCart=(id)=>{
   const url=` https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`
   fetch(url)
   .then(res=>res.json())
   .then(data=>displayCart(data.details)
   )
}
 const displayCart=(details)=>{
    console.log(details);
    const title=`${details.title}`
    const foodImg=`${details.foodImg}`
    const price=Number(`${details.price}`)
    const objectCart={
        id: cart.length+1,
        title: title,
        foodImg:foodImg,
        price:price
    }
    
    cart.push(objectCart)
    console.log(cart);
    cart.map(food=>{

    })
 }
loadCategories()
loadRandomFood()