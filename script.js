const data = JSON.parse(localStorage.getItem("groupedData"));
function storedata() {
            const data = JSON.parse(localStorage.getItem("groupedData")) || {
            google: [],twitter: [],facebook: [],w3schools: []
            };

            let category = document.getElementById("cat").value
            let bookmark = document.getElementById("book").value

            if (bookmark.trim() === "") {
                alert("Please enter content");
                return;
            }

            data[category].push(bookmark);
            localStorage.setItem("groupedData", JSON.stringify(data));
            document.getElementById("book").value = ""
            document.getElementById("cat").value=""
            show();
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
                    localStorage.setItem(newCategory)
                    let option=document.createElement("option")
                    option.value=newCategory
                    option.textContent=newCategory
                    category.insertBefore(option, category.lastElementChild);

            category=newCategory

        }
    }
    function deleteurl(category,index){
        data[category].splice(index,1)
        localStorage.setItem("groupedData", JSON.stringify(data));
        show()

    }
    function editurl(category,index){
        let updateurl=window.prompt("Enter edited URL:", data[category][index])
        data[category][index]=updateurl
        localStorage.setItem("groupedData",JSON.stringify(data))
        show()
    }
    
    