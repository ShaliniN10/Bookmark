import React, { useState,  useEffect } from "react";

export default function StoredData() {
  const [groupedData, setGroupedData] = useState({});
  const [category, setCategory] = useState("");
  const [url, setUrl] = useState("");

 
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("groupedData")) || {};
    setGroupedData(data);
  }, []);

 
  useEffect(() => {
    localStorage.setItem("groupedData", JSON.stringify(groupedData));
  }, [groupedData]);

 
  const validateUrl = (value, categoryData) => {
    if (categoryData?.some(item => item.url === value)) {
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
      url: url
    };

    setGroupedData({
      ...groupedData,
      [category]: [...(groupedData[category] || []), newBookmark]
    });

    setUrl("");
    setCategory("");
  };

 
  const deleteUrl = (cat, id) => {
    const updatedCategory = groupedData[cat].filter(item => item.id !== id);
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

    try {
      new URL(newUrl);
    } catch {
      alert("Enter valid url");
      return;
    }

    const updatedCategory = groupedData[cat].map(item =>
      item.id === id ? { ...item, url: newUrl } : item
    );

    setGroupedData({
      ...groupedData,
      [cat]: updatedCategory
    });
  };

  const addCategory = () => {
    const newCategory = prompt("Enter new Category:");
    if (!newCategory || groupedData[newCategory]) return;

    setGroupedData({
      ...groupedData,
      [newCategory]: []
    });
  };


  const removeCategory = () => {
    const cat = prompt("Enter category to remove:");
    if (!groupedData[cat]) return;

    const updated = { ...groupedData };
    delete updated[cat];
    setGroupedData(updated);
  };

 
  const resetAll = () => {
    localStorage.removeItem("groupedData");
    setGroupedData({});
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Bookmark Manager</h2>

    
      

      <br /><br />

      
      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        {Object.keys(groupedData).map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={e => setUrl(e.target.value)}
      />

      <button onClick={addBookmark}>Add</button>

      <br /><br />



    
      {Object.keys(groupedData).map(cat => (
        groupedData[cat].length > 0 && (
          <div key={cat}>
            <strong>{cat}</strong>
            <br />

            {groupedData[cat].map(item => (
              <div key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.url}
                </a>

                <button onClick={() => deleteUrl(cat, item.id)}>
                  Delete
                </button>

                <button onClick={() => editUrl(cat, item.id)}>
                  Edit
                </button>

                <br />
              </div>
            ))}

            <br />
          </div>
        )
      ))}

      <div>
      <button onClick={removeCategory}>Remove Category</button>
      <button onClick={resetAll}>Reset All</button>
      <button onClick={addCategory}>Add Category</button>
      </div>
    </div>
  );
}