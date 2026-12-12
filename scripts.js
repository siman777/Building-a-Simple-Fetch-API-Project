const BASEURL = "https://dummyjson.com";
const btn = document.querySelector("#Show-products");
const listContainer = document.querySelector("#product-list");

function handleClick() {
    getData(BASEURL).then((data)=>showData(listContainer,data.products)).catch((err)=>handleError(listContainer,err));
}

async function getData(url) {
    try {
        const data = await fetch(`${url}/products`)
        if(!data.response){
            throw new Error;
        }
        return data.json();
    }
    catch (e) {
        throw new Error("error occured")
    }
    finally {
        console.log("code is terminated")
    }

}

function showData(listContainer,data){
    listContainer.innerHTML="";
    data.forEach((element) => {
        const newList=document.createElement("li");
        newList.textContent=element.title;
        listContainer.appendChild(newList);
    });
}


function handleError(listContainer,error){
    listContainer.innerHTML="";
    const h1=document.createElement("h1");
    h1.textContent=error;
    listContainer.appendChild(h1);
}

btn.addEventListener("click", handleClick);
