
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
            if(validateUrl(bookmark)){ 
            data[category].push(bookmark);
            localStorage.setItem("groupedData", JSON.stringify(data));
            document.getElementById("book").value = ""
            document.getElementById("cat").value=""
            show();
            }else{
                window.alert("Enter a valid url")
            }
        }

        function show() {
            const data = JSON.parse(localStorage.getItem("groupedData"))
             
            let output = "";

            for (const category in data) {
               // output += '<strong>'+category+'<br></strong>';
                if (data[category].length > 0) {
                    output += '<strong>'+category+'<br></strong>';
                    data[category].forEach((link ,index)=> {
                        output += `<a  id ="del" href="${link}">${link}</a>`+
                        `<button onclick="deleteurl('${category}',${index})">delete</button> `+
                        `<button onclick="editurl('${category}',${index})">edit</button>`+'<br>' ;
                    });
                    
                }
                output+='<br>'
            }
            document.getElementById("output").innerHTML = output;

        }
        function reset(){
            document.getElementById("output").innerHTML=""
            localStorage.removeItem("groupedData")
        }
        
    function addCategory(){
        let category=document.getElementById("cat")
        if(category.value=="add"){
            let newCategory=prompt("Enter new Category:")
            //localStorage.setItem("groupedData",JSON.stringify(newCategory))
            let option=document.createElement("option")
            option.value=newCategory
            option.textContent=newCategory
            category.insertBefore(option, category.lastElementChild);

            category=newCategory
            document.getElementById("cat").value=category
            storedata()

        }
    }
    function deleteurl(category,index){
        const data = JSON.parse(localStorage.getItem("groupedData"));
        data[category].splice(index,1)
        localStorage.setItem("groupedData", JSON.stringify(data));
        show()

    }
    function editurl(category,index){
        const data = JSON.parse(localStorage.getItem("groupedData"));
        let updateurl=window.prompt("Enter edited URL:")
        if(validateUrl(updateurl)){ 
        data[category][index]=updateurl
        localStorage.setItem("groupedData",JSON.stringify(data))
        show()
        }
        else{
            window.alert("Not an url")
        }
    }
    function validateUrl(category){
        try{
            new URL(category)
                return true
        }catch{
                return false
            }
    }
    
    function removerCategory(){

    }