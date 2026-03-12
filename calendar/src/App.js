import './App.css';
import { useState,useEffect } from 'react';



function App({ handleSelectDate }) {
 
   const [date,setDate] = useState(new Date());
   const [view, setView] = useState('date');
   const [yearStart, setYearStart] = useState(date.getFullYear() - 10);
  
  //  const handleChange = (e) => {
  //   const date = new Date(e.target.value);
  //   handleSelectDate(date);
  // };

  useEffect(() => {
    localStorage.setItem("selectedDate", date.toISOString());
  }, [date]);

  useEffect(() => {

    const handleStorageChange = (event) => {
    if (event.key === "selectedDate") {
      setDate(new Date(event.newValue));
    }
  };

  window.addEventListener("storage", handleStorageChange);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
  };

  }, []);

  
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
 

  return (

    <div className="App">
      <div id="header">
        
          <div className='select'>
            <button onClick={()=>setView("month")}>{months[date.getMonth()]}, {date.getFullYear()}</button>
            <button onClick={()=>setDate(new Date(date.getFullYear()-1,date.getMonth(),date.getDate()))}>{'<<'}</button>
            <button onClick={()=>setDate(new Date(date.getFullYear(), date.getMonth()-1, 1))}>{'<'}</button>
            <button onClick={()=>setDate(new Date(date.getFullYear(), date.getMonth()+1, 1))}>{'>'}</button>
            <button onClick={()=>setDate(new Date(date.getFullYear()+1,date.getMonth(),date.getDate()))}>{'>>'}</button>

          </div>
     </div>
      {view === "month" && (
          <MonthComponent date={date} setDate={setDate} setView={setView} />
        )}
      {view === "year" && (
          <YearComponent date={date} setDate={setDate} yearStart={yearStart} setYearStart={setYearStart} setView={setView} />   
       )}
    
        {view === "date" && (
         <DateComponent date={date} setDate={setDate} handleSelectDate={handleSelectDate}   />
        )}
    </div>
  );
}

export default App;
 






function DateComponent({date, setDate, handleSelectDate}){
  const days = ['Sun ', 'Mon ', 'Tue ', 'Wed' , 'Thu ', 'Fri ', 'Sat '];
  const daysInMonth = ()=>{
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    console.log(firstDay);
    
    const daysArray = [];
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    console.log(lastDay);
    for(let i=firstDay;i>0;i--){
      daysArray.push(new Date(date.getFullYear(), date.getMonth(), -i+1));
    }
    for(let i=1;i<=lastDay;i++){
      daysArray.push(new Date(date.getFullYear(), date.getMonth(), i));
    }
    for(let i=1;i<=35-firstDay-lastDay;i++){
      daysArray.push(new Date(date.getFullYear(), date.getMonth()+1, i));
    }
    
    return daysArray;  
  }

    const isSameDay = (day1, day2) => {
    return day1 && day2 &&day1.getDate() === day2.getDate() && day1.getMonth() === day2.getMonth() && day1.getFullYear() === day2.getFullYear();
  }
  const handleChangeDate = (day) => {
  if (!day) return;
  setDate(day);

  handleSelectDate(day);
};

  return( 
    <>        
          <div id="days">
          {days.map((day) => (
            <div key={day}> {day}</div>
          ))}
          </div> 
            <div id ="date">
        {daysInMonth().map((day,index)=>(
          <button id='day-value' key={index} className={isSameDay(day,date)?'day-current':'day-value'} onClick={()=>handleChangeDate(day)}>
            {day?day.getDate():'' }
          </button>
        ))}
        
        </div>
    <h2>{date.toDateString()}</h2>
          </>
  );
}



function YearComponent({date, setDate, yearStart, setYearStart,setView}){
  return (
  <div className="year-grid">
           <button onClick={()=>setYearStart(yearStart-20)}>{'<'}</button>
           <button onClick={()=>setYearStart(yearStart+20)}>{'>'}</button>
          
          
          {Array.from({length:20}, (_, i) => yearStart + i).map((year)=>(
            <button
              key={year}
              className={
                year === date.getFullYear()
                ? "year-selected"
                : "year-box"
              }
              onClick={()=>{
                setDate(new Date(year, date.getMonth(), 1));
                setView("month");
              }}
            >
              {year}
            </button>
          ))}

        </div>
  );
}


function MonthComponent({date, setDate, setView}){
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  return (
    <div className="month-grid">

          <div className="month-header">
            <button
              onClick={()=>setView("year")}
              className="year-button"
            >
              {date.getFullYear()}
            </button>
          </div>

          <div className="months">

            {months.map((month,index)=>(

              <button
                key={index}
                className={
                  index === date.getMonth()
                  ? "month-selected"
                  : "month-box"
                }
                onClick={()=>{
                  setDate(new Date(date.getFullYear(), index, date.getDate()));
                  setView("date");
                }}
              >
                {month}
              </button>

            ))}

          </div>

        </div>
  );
}