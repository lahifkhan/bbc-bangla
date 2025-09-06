const loadCatagories =() =>{
    fetch("https://news-api-fs.vercel.app/api/categories")
    .then(res => res.json())
    .then(data => showCatagories(data.categories))
    .catch(eror => console.log(eror));
}


const removeBorderClass =() =>{
        const allCatBtn = document.querySelectorAll(".cat-btn");
        for(let btn of allCatBtn){
            btn.classList.remove("border-red-600","border-b-4")
        }
}

const loadCategoriesNews =(id) =>{
    console.log(id)
    fetch(`https://news-api-fs.vercel.app/api/categories/${id}`)
    .then(res => res.json())
    .then(data => {

        showCatagoriesNews(data.articles);
        removeBorderClass();
        catBtn = document.getElementById(`cat-btn-${id}`);
        catBtn.classList.add("border-red-600","border-b-4");
        

    })

}
loadCategoriesNews('main');
let bookMarks = [];
//load bookmark
const loadBookMark =(e) =>{
    //console.log(e.target.parentNode.children[1].children[0]);
    const id = e.target.parentNode.children[1].children[0].id;
    const title= e.target.parentNode.children[1].children[0].innerText
    bookMarks.push(
        {
            id:id,
            title:title
        }
    )
    showBookMarks(bookMarks);
}

//show bookMarks

const showBookMarks = (bkMarks)=>{
    const bookmarkContainer = document.getElementById("bookMarkContainer");
    bookmarkContainer.innerHTML="";
    bkMarks.forEach(bookMark =>{
            const bookMarkCard = document.createElement("div");
            bookMarkCard.innerHTML=`
                <div class="border-1 border-gray-200 shadow-md p-4">
                    <p class="text-2xl"> ${bookMark.title} </p>
                    <button onclick="handleDeleteBtn('${bookMark.id}')" class="btn"> delete </button>
                </div>
            `;
            bookmarkContainer.append(bookMarkCard);


    })

}

// handle delete button 
const handleDeleteBtn =(id)=>{
    console.log(id);
    const fillterBookMarks = bookMarks.filter(bookMark => bookMark.id !== id);
    bookMarks=fillterBookMarks;
    showBookMarks(bookMarks);
}
const showCatagoriesNews =(articles)=>{
    console.log(articles);
    newsCardContainer = document.getElementById("news-card-container");
    newsCardContainer.innerHTML="";

    if(articles.length===0){
        newsCardContainer.innerHTML=`
          <h1 class="col-span-full text-2xl font-bold text-center"> No news Found </h1>
        `
    }

    articles.forEach(article => {
        const newsCard = document.createElement("div");
        newsCard.innerHTML=`
            <div class="border-2 border-gray-300 shadow-lg p-4 space-y-4 h-full flex justify-between flex-col">
                    <img src="${article.image.srcset[4].url}" alt="">
                    <div>
                        <p class="text-2xl" id="${article.id}">${article.title}</p>
                        <p>${article.time}</p>
                    </div>
                    <button onclick="loadBookMark(event)" class="btn">Bookmark</button>
                </div>
        `
        newsCardContainer.append(newsCard);
    })

}

const showCatagories =(categories) =>{
    const categoryContainer = document.getElementById("catagory-container");
    categoryContainer.innerHTML ="";

    categories.forEach(category => {
        let catagoryName = document.createElement("div");
        catagoryName.innerHTML =`
          <li id="cat-btn-${category.id}" onclick="loadCategoriesNews('${category.id}')" class="hover:border-b-4 hover:border-red-600 cat-btn">${category.title}</li>
        `
        categoryContainer.append(catagoryName);
    });

}

loadCatagories();

