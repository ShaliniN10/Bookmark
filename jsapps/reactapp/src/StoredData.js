import React, { useState, useEffect, createContext, useContext,memo} from "react";
import useMenu from "./UseMenu";
import "./index.css";

const BookmarkContext = createContext();

function BookmarkProvider({ children }) {
  const [groupedData, setGroupedData] = useState( JSON.parse(localStorage.getItem("groupedData")) || {});

  const [selectedCategory, setSelectedCategory] = useState("");

  

  useEffect(() => {
    localStorage.setItem("groupedData", JSON.stringify(groupedData));
  }, [groupedData]);

  return (
    <BookmarkContext.Provider value={{groupedData,setGroupedData,selectedCategory,setSelectedCategory}} >{children}</BookmarkContext.Provider>
  );
}



export default function StoredData() {
  return (
    <BookmarkProvider>
      <div id='whole'>
        <Sidebar />
        <BookmarkManager />
      </div>
    </BookmarkProvider>
  );
}




function Sidebar() {
  const [category, setCategory] = useState("");

  const { groupedData, setSelectedCategory, setGroupedData } = useContext(BookmarkContext);

  const {menu,handleRightClick,deleteCategory,editCategory,closeMenu} = useMenu(groupedData, setGroupedData,setSelectedCategory);

  const addCategory = () => {
    const newCategory = prompt("Enter new Category:");

    if (!newCategory || groupedData[newCategory]) return;

    setGroupedData({
      ...groupedData,
      [newCategory]: []
    });

    setCategory(newCategory);
  };

  return (
    <div id="sidebar" onClick={closeMenu}>

      <h3>Categories</h3>

      {Object.keys(groupedData).map((cat) => (
        <div id="side-cat" key={cat} onClick={() => setSelectedCategory(cat)} onContextMenu={(e) => handleRightClick(e, cat)} >
           {cat}
        </div>
      ))}

      <button id="add-cat" onClick={addCategory}>
        + Add Category
      </button>

      {menu.visible && (
        <ul id="context-menu" style={{ top: menu.top, left: menu.left }}>
          <li onClick={editCategory}>Edit Category</li>
          <li  onClick={deleteCategory}>Delete Category</li>
        </ul>
      )}

    </div>
  );
}






function BookmarkManager() {
  const { groupedData, setGroupedData, selectedCategory } = useContext(BookmarkContext);

  const [category, setCategory] = useState("");
  const [url, setUrl] = useState("");

  const validateUrl = (value, categoryData) => {
    if (categoryData?.some((item) => item.url === value)) {
      alert("Already exists");
      return false;
    }

    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  };

  const addBookmark = () => {
    if (!url.trim()) {
      alert("Please enter content");
      return;
    }

    if (!category) {
      alert("Choose one category");
      return;
    }

    if (!validateUrl(url, groupedData[category])) {
      alert("Enter valid url");
      return;
    }

    const newBookmark = {
      id: Date.now(),
      url
    };

    setGroupedData({
      ...groupedData,
      [category]: [...(groupedData[category] || []), newBookmark]
    });

    setUrl("");
  };

  const deleteUrl = (cat, id) => {
    const updatedCategory = groupedData[cat].filter((item) => item.id !== id);

    const updated = { ...groupedData };

    if (updatedCategory.length === 0) {
      delete updated[cat];
    } else {
      updated[cat] = updatedCategory;
    }

    setGroupedData(updated);
  };

  const editUrl = (cat, id) => {
    const newUrl = prompt("Enter edited URL:");

    if (!newUrl) return;

    if (!validateUrl(newUrl, groupedData[cat])) {
      alert("Enter valid url");
      return;
    }

    const updatedCategory = groupedData[cat].map((item) =>
      item.id === id ? { ...item, url: newUrl } : item
    );

    setGroupedData({
      ...groupedData,
      [cat]: updatedCategory
    });
  };



  const resetAll = () => {
    localStorage.removeItem("groupedData");
    setGroupedData({});
  };

  // const handleSelect = (event) => {
  //   if (event.target.value === "add") {
  //     addCategory();
  //   } else {
  //     setCategory(event.target.value);
  //   }
  // };

  return (
   
    <div id="right" >
      <div id="header">
        <h2 className="title">Bookmark Manager</h2>

        <label>
          <strong>Select Category</strong>
        </label>
        <br />

        <select
          id="cat"
          className="category-select"
          value={category}
          onChange={(event)=>setCategory(event.target.value)}
        >
          <option value="">Select Category</option>

          {Object.keys(groupedData).map((cat) => (
            <option key={cat}>{cat}</option>
          ))}

          {/* <option value="add">add Category</option> */}
        </select>

        <br />

        <label>
          <strong>Enter URL</strong>
        </label>
        <br />

        <input id="book"
          type="text"
          placeholder="Enter URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}/>

        <div id="btn" >
          <button id="submit"  onClick={addBookmark}> Submit </button>

          {/* <button id="remove"  onClick={removeCategory}>  Remove Category</button> */}

          <button id="reset"  onClick={resetAll}> Reset All
          </button>
        </div>
      </div>
          
      <div id="left" >
        <Show
          groupedData={groupedData}
          deleteUrl={deleteUrl}
          editUrl={editUrl}
          selectedCategory={selectedCategory} />
      </div>
    </div>
   
  );
}



const Show=memo(function Show({ groupedData, deleteUrl, editUrl, selectedCategory }) {

  console.log("render show");
  const items = groupedData[selectedCategory] || [];

  return (
    <div >
      <h3 >{selectedCategory}</h3>

      {items.map((item) => (
        <div key={item.id} className="bookmark-item">
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="bookmark-link"
          >
            {item.url}
          </a>

          <button
            id="delete"
            className="delete-btn"
            onClick={() => deleteUrl(selectedCategory, item.id)}
          >
            Delete
          </button>

          <button
            id="edit"
            className="edit-btn"
            onClick={() => editUrl(selectedCategory, item.id)}
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
});