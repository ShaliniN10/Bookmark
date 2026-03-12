function storedata() {
    const data = JSON.parse(localStorage.getItem("groupedData")) || {};

    let category = document.getElementById("cat").value
    if(data[category]==null)
        data[category]=[]
    let bookmark = document.getElementById("book").value

    if (bookmark.trim() === "") {
        alert("Please enter content");
        return;
    }
    if(category==""){
        alert("Choose one category")  
          alert("Choose one category") // NO I18N
        return 
    }

    if(validateUrl(bookmark,data[category])){ 
        const newBookmark={
            id:Date.now(),
            url:bookmark
        }
        data[category].push(newBookmark);
        localStorage.setItem("groupedData", JSON.stringify(data));
        document.getElementById("book").value = ""
        document.getElementById("cat").value=""
        show();
        }else{
            window.alert("Enter a valid url.") // NO I18N
            document.getElementById("book").value=""
        }
    }


        
function show() {
    document.getElementById("output").innerText=""
        
    const data = JSON.parse(localStorage.getItem("groupedData"))
    let output=document.getElementById("output");    
    for (const category in data) {
                
        if (data[category].length > 0) {
            let categoryDiv = document.createElement("div");
            categoryDiv.id = "cat-" + category;

            let strong=document.createElement("strong")
            strong.innerText=category
            output.appendChild(strong);

            categoryDiv.appendChild(strong);
            categoryDiv.appendChild(document.createElement("br"))
                    
            output.appendChild(categoryDiv)
            //let delb;
            data[category].forEach((element) => {
                    singleElement(category,element)

            });
        
            //output.appendChild(document.createElement("br"))        
         }
               
    }
            
            // document.getElementById("output").textContent = output;

}



function singleElement(category,element){
    const row = document.createElement("div");
    row.id = "item-" + element.id;
    let a=document.createElement("a")
    a.href=element.url
    a.textContent=element.url
    row.appendChild(a) 
    
    delb=document.createElement("button")
    delb.innerText="delete" // NO I18N
    delb.id="delete"
    delb.addEventListener("click",()=>deleteurl(category,element.id))
    row.appendChild(delb)  


    let edit=document.createElement("button")
    edit.addEventListener("click",()=>editurl(category,element.id))
    edit.innerText="edit"  // NO I18N
    edit.id="edit"
    row.appendChild(edit)
    row.appendChild(document.createElement("br"))
    output.appendChild(row)
    document.querySelector("#delete").remove();
    
    //output.appendChild(document.createElement("br"))
        
}
 
function reset(){
    document.getElementById("output").innerText=""
    localStorage.removeItem("groupedData")
}
        
function addCategory(){
    const data = JSON.parse(localStorage.getItem("groupedData")) // NO I18N
    let category=document.getElementById("cat")
    if(category.value=="add"){
        let newCategory=prompt("Enter new Category:")
        if(data[newCategory]){
            return
        }
            //localStorage.setItem("groupedData",JSON.stringify(newCategory))
        let option=document.createElement("option")
        option.value=newCategory
        option.textContent=newCategory
        option.id=newCategory
        category.insertBefore(option, category.lastElementChild);
        category=newCategory
        document.getElementById("cat").value=category   

        }
    }



function deleteurl(category, id) {
    const data = JSON.parse(localStorage.getItem("groupedData")) || {};  // NO I18N
    
    data[category] = data[category].filter(item => item.id != id);
    if (data[category].length == 0) {
        delete data[category];
        const el = document.getElementById("cat-" + category);
         el.remove();
        const item=document.getElementById("item-"+id)
         item.remove()

    } else {
        const item=document.getElementById("item-"+id)
        item.remove()
        
    }

    localStorage.setItem("groupedData", JSON.stringify(data));  // NO I18N
}
 

    function editurl(category,id){
        const data = JSON.parse(localStorage.getItem("groupedData"));
        let updateurl=window.prompt("Enter edited URL:")
        let element={}
        if(validateUrl(updateurl,data[category])){
            for (let i = 0; i < data[category].length; i++) {
                if (data[category][i].id === id) {
                    data[category].url=updateurl
                    element.id=id
                    element.url=updateurl
                    break;
                }
            }
         
        localStorage.setItem("groupedData",JSON.stringify(data))  // NO I18N
        }else{
            window.alert("Enter valid url") // NO I18N
        }
        singleElement(category,element)

    }


    function validateUrl(bookmark,data){
        
            if(data.includes(bookmark)){
                window.alert("already exist") // NO I18N
                return false
            }
        
        try{
            new URL(bookmark)
                return true
        }catch{
                return false
            }
    }
  
    
    function removeCategory(){
        const data = JSON.parse(localStorage.getItem("groupedData")); // NO I18N
    
        let removecat= window.prompt("Enter category to remove:") // NO I18N
        if(data[removecat]){ 
        let cat=document.getElementById(removecat)
        if(data[removecat].length>0){ 
         data[removecat].forEach(element => {
            deleteurl(removecat,element.id)
            
        });
    }
        //let catelement=document.getElementById("cat-"+removecat)
        cat.remove()
        
        //catelement.remove()

        if(data[removecat])
        delete data[removecat];
        else
        console.log("error")
        
        localStorage.setItem("groupedData",JSON.stringify(data))  // NO I18N
        }
        

    }


     window.addEventListener("storage", (event) => {
    if (event.key === "groupedData") {
        show();
    }
   });

// import React, { useState,  useEffect } from "react";

// export default function StoredData() {
//   const [groupedData, setGroupedData] = useState({});
//   const [category, setCategory] = useState("");
//   const [url, setUrl] = useState("");

 
//   useEffect(() => {
//     const data = JSON.parse(localStorage.getItem("groupedData")) || {};
//     setGroupedData(data);
//   }, []);

 
//   useEffect(() => {
//     localStorage.setItem("groupedData", JSON.stringify(groupedData));
//   }, [groupedData]);

 
//   const validateUrl = (value, categoryData) => {
//     if (categoryData?.some(item => item.url === value)) {
//       alert("Already exists");
//       return false;
//     }

//     try {
//       new URL(value);
//       return true;
//     } catch {
//       return false;
//     }
//   };

//   const addBookmark = () => {
//     if (!url.trim()) {
//       alert("Please enter content");
//       return;
//     }

//     if (!category) {
//       alert("Choose one category");
//       return;
//     }

//     if (!validateUrl(url, groupedData[category])) {
//       alert("Enter valid url");
//       return;
//     }

//     const newBookmark = {
//       id: Date.now(),
//       url: url
//     };

//     setGroupedData({
//       ...groupedData,
//       [category]: [...(groupedData[category] || []), newBookmark]
//     });

//     setUrl("");
//     setCategory("");
//   };

 
//   const deleteUrl = (cat, id) => {
//     const updatedCategory = groupedData[cat].filter(item => item.id !== id);
//     const updated = { ...groupedData };

//     if (updatedCategory.length === 0) {
//       delete updated[cat];
//     } else {
//       updated[cat] = updatedCategory;
//     }

//     setGroupedData(updated);
//   };

  
//   const editUrl = (cat, id) => {
//     const newUrl = prompt("Enter edited URL:");
//     if (!newUrl) return;

//     try {
//       new URL(newUrl);
//     } catch {
//       alert("Enter valid url");
//       return;
//     }

//     const updatedCategory = groupedData[cat].map(item =>
//       item.id === id ? { ...item, url: newUrl } : item
//     );

//     setGroupedData({
//       ...groupedData,
//       [cat]: updatedCategory
//     });
//   };

//   const addCategory = () => {
//     const newCategory = prompt("Enter new Category:");
//     if (!newCategory || groupedData[newCategory]) return;

//     setGroupedData({
//       ...groupedData,
//       [newCategory]: []
//     });
//   };


//   const removeCategory = () => {
//     const cat = prompt("Enter category to remove:");
//     if (!groupedData[cat]) return;

//     const updated = { ...groupedData };
//     delete updated[cat];
//     setGroupedData(updated);
//   };

 
//   const resetAll = () => {
//     localStorage.removeItem("groupedData");
//     setGroupedData({});
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Bookmark Manager</h2>

    
      

//       <br /><br />

      
//       <select
//         value={category}
//         onChange={e => setCategory(e.target.value)}
//       >
//         <option value="">Select Category</option>
//         {Object.keys(groupedData).map(cat => (
//           <option key={cat} value={cat}>{cat}</option>
//         ))}
//       </select>

//       <input
//         type="text"
//         placeholder="Enter URL"
//         value={url}
//         onChange={e => setUrl(e.target.value)}
//       />

//       <button onClick={addBookmark}>Add</button>

//       <br /><br />



    
//       {Object.keys(groupedData).map(cat => (
//         groupedData[cat].length > 0 && (
//           <div key={cat}>
//             <strong>{cat}</strong>
//             <br />

//             {groupedData[cat].map(item => (
//               <div key={item.id}>
//                 <a
//                   href={item.url}
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   {item.url}
//                 </a>

//                 <button onClick={() => deleteUrl(cat, item.id)}>
//                   Delete
//                 </button>

//                 <button onClick={() => editUrl(cat, item.id)}>
//                   Edit
//                 </button>

//                 <br />
//               </div>
//             ))}

//             <br />
//           </div>
//         )
//       ))}

//       <div>
//       <button onClick={removeCategory}>Remove Category</button>
//       <button onClick={resetAll}>Reset All</button>
//       <button onClick={addCategory}>Add Category</button>
//       </div>
//     </div>
//   );
// }