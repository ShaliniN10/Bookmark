import  { use, useEffect, useState } from 'react';
import './index.css';
import App from './App';

function Main() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date() );
  const [position, setPosition] = useState("bottom");
  useEffect(() => {
    localStorage.setItem("selectedDate", selectedDate.toISOString());
  }, [selectedDate]);
    
  useEffect((event)=>{
    const handleStorageChange = (event) => {
      if (event.key === "selectedDate") {
        setSelectedDate(new Date(event.newValue));
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };  
  },[])
  
const handleClick = (e) => {
  const rect = e.target.getBoundingClientRect();
  const calendarHeight = 400;
  const spaceBelow = window.innerHeight - rect.bottom;

  const spaceAbove = rect.top;
  

  if (spaceBelow < calendarHeight && spaceAbove > calendarHeight) {
    setPosition("bottom");
  } else {
    setPosition("top");
  }

  setShowCalendar(!showCalendar);
}; 

const handleSelectDate = (date) => {
  setSelectedDate(date);
  setShowCalendar(false);
};      
  return (
    <div className="main">
      <div className="calendar-container">

        <input className="set-date"  onClick={handleClick} readOnly value={selectedDate ? selectedDate.toDateString() : "Set Date"} />
        <input className="set-date"  onClick={handleClick} readOnly value={selectedDate ? selectedDate.toDateString() : "Set Date"} />

       
        {showCalendar && (
          <div  className={`calendar-popup ${position}`}>
            <App  handleSelectDate={handleSelectDate}   />
          </div>
        )}

   </div>

 
    </div>
  );
}

export default Main;