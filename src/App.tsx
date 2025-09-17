import React, {useState} from 'react';
import JsPeriodPicker from "./app/JsPeriodPicker";

function App() {
    const [startDate, setStartDate] = useState<Date | undefined>(undefined);
    const [endDate, setEndDate] = useState<Date | undefined>(undefined);
    const marked = [new Date('2025-09-11'),new Date('2025-09-17'),new Date('2025-09-03'),new Date('2025-09-02')];
    return (
    <div className="App">
      <JsPeriodPicker
          startDate={startDate}
          endDate={endDate}
          marked={marked}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
          onClear={() => {setStartDate(undefined); setEndDate(undefined)}}
          onSave={()=>console.log("save")}
          onChange={(v)=>console.log(v)}
      />
    </div>
    );
}

export default App;
