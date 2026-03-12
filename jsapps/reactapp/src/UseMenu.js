import { useState } from "react";

export default function useMenu(groupedData, setGroupedData,setSelectedCategory) {

  const [menu, setMenu] = useState({visible: false, top: 0, left: 0,category: null });

  const handleRightClick = (e, cat) => {
    e.preventDefault();

    setMenu({ visible: true, top: e.pageY,left: e.pageX, category: cat });
  };

  const closeMenu = () => {
    setMenu({visible: false });
  };

  const deleteCategory = () => {
    const updated = { ...groupedData };

    delete updated[menu.category];
    setSelectedCategory("");
    setGroupedData(updated);
    
    closeMenu();
  };

  const editCategory = () => {
    const newName = prompt("Enter new category name");
    if (!newName || groupedData[newName]) return;
    const updated = { ...groupedData };
    updated[newName] = updated[menu.category];
    delete updated[menu.category];

    setGroupedData(updated);

    closeMenu();
  };

  return { 
    
    menu,
    handleRightClick,
    deleteCategory,
    editCategory,
    closeMenu
  };
}

