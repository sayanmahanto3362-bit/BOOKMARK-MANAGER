const API_URL =  "https://crudcrud.com/api/f9a58551a0d34033b661805139a705b3/bookmarks";
let editId = null;

document.addEventListener("DOMContentLoaded",function (){
       axios.get(API_URL)
        .then((response) => {
            displayBookMarks(response.data);
        })
        .catch((error) => {
            console.log(error);
        });
});



function formSubmit(event){
    event.preventDefault();

    const bName = event.target.bookmarkName.value.trim();
    const bUrl = event.target.bookmarkUrl.value.trim();

    const user = {
        bName,bUrl
    };

    if(editId !== null){
          axios.put(`${API_URL}/${editId}`, user)
            .then(() => {
                update(user, editId);
                 editId = null;
                event.target.reset();
                document.querySelector("#btn").textContent = "ADD";
            })
            .catch((error) => {
                console.log(error);
            });

    }else{
        axios.post(API_URL, user)
            .then((response) => {
                displayBookMarks([response.data]);
                event.target.reset();
            })
            .catch((error) => {
                console.log(error);
            });
    }

    

}


function displayBookMarks(bookM){
     
    const bookList = document.querySelector("#bList");

    bookM.forEach((bMark)=>{
        const  li = document.createElement("li");
         li.id = bMark._id;
        li.classList.add("mb-3");
         const name = document.createElement("span");
        name.textContent = bMark.bName;
        const link = document.createElement("a");
       
         
        link.href=bMark.bUrl;
        link.textContent=bMark.bUrl;
        link.target="_blank";
        link.classList.add("ms-2");
         
        
        const editBtn = document.createElement("button");
        editBtn.textContent="Edit";
        editBtn.classList.add("btn", "btn-warning", "btn-sm", "ms-2");

        editBtn.addEventListener("click",()=>{
            editBookMark(bMark);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent="Delete";
        deleteBtn.classList.add("btn", "btn-danger", "btn-sm", "ms-3");

        deleteBtn.addEventListener("click",()=>{
            deleteBookMark(bMark._id);
        });
         li.append(name,link,editBtn,deleteBtn);

         bookList.appendChild(li);


    });


}

function editBookMark(data){
     
    const bMarkInput = document.querySelector("#bname");
    const bUrlInput = document.querySelector("#bUrl");

    bMarkInput.value=data.bName;
    bUrlInput.value=data.bUrl;

    editId = data._id;

     document.querySelector("#btn").textContent = "UPDATE";
}

function update(data,id){
       
    const li = document.getElementById(id);

    if (li) {
         li.querySelector("span").textContent = data.bName;
        const link = li.querySelector("a");
           
        link.href = data.bUrl;
        link.textContent = data.bUrl;
        
        

    }
    

}

function deleteBookMark(id){
    
    axios.delete(`${API_URL}/${id}`)
        .then(() => {

            const li = document.getElementById(id);

            if (li) {
                li.remove();
            }


        })
        .catch((error) => {
            console.log(error);
        });
}

