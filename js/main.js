let featuredDiv = document.querySelector(".FeaturedDiv");
let popularDiv = document.querySelector(".popularDiv");
let Books = document.querySelector(".showBestSellingBooks");
async function get() {
  try {
    const res = await fetch("https://wolnelektury.pl/api/authors/adam-mickiewicz/kinds/liryka/parent_books/")
    if (!res.ok) {
      throw new Error("response error");
    }
    const data = await res.json();
    showFeatured(data);
    } catch (error) {
    console.log("error happen ", error)
  }
}
get();
function showFeatured(data) {
  let lastFour = data.slice(-4);
  let FirstEight = data.slice(0, 8);
  let content1 = "";
  let content2 = "";

  lastFour.forEach(book => {
    content1 += `
     <div class="container-fluid col-lg-3 col-md-6 col-8 mt-3 text-center">
        <div class="  bg-light py-5 w-100">
         <img class="w-50 mx-auto container" src="${book?.simple_thumb}">
        </div>  
        <h3 class="mt-4">${book?.title}</h3>
        <p>${book?.author}</p> 
      </div>`
  });
  featuredDiv.innerHTML = content1;
  FirstEight.forEach(book => {
    content2 += `
      <div class="container-fluid col-lg-3 col-md-6 col-8 mt-3 text-center">
        <div class="  bg-light py-5 w-100">
         <img class="w-50 mx-auto container" src="${book?.simple_thumb}">
        </div>  
        <h3 class="mt-4">${book?.title}</h3>
        <p>${book?.author}</p> 
      </div>`
  });
  popularDiv.innerHTML = content2;}
async function get_eight_book() {
  try {
    const res = await fetch("https://wolnelektury.pl/api/books/studnia-i-wahadlo/")
    if (!res.ok) {
      throw new Error("response error");
    }
    const datas = await res.json();
    showBestSellingBooks(datas);
  } catch (error) {
    console.log("error happen ", error)
  }
}
get_eight_book();
function showBestSellingBooks(datas) {
  Books.innerHTML = `
      <div class="w-100 row d-flex justify-content-around flex-wrap bg-light my-4 py-4 g-0">
        <div class="col-lg-5 col-md-5 col-8 container"><img class="img-fluid" src="${datas.simple_thumb}"/></div>
        <div class="col-lg-5 col-md-5 col-8">
          <h1>Best Selling Books</h1>
          <div class=" small_line mt-5"></div> 
          <p class="mt-5">${datas?.authors?.[0]?.name}</p>
          <h2 class="mt-5">${datas?.title}</h2>
          <p class ="mt-5">Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores possimus vel, eveniet eaque consectetur 
                dignissimos.eveniet eaque consectetur dignissimos</p>
          <button class="btn btn-outline-warning  m-2">Shop It Now➜</button>
        </div>
      </div>`
}