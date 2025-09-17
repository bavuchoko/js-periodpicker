import {FC, useRef, useState} from "react";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCalendarMinus,} from "@fortawesome/free-regular-svg-icons";
import {useOutsideClick} from "./hook/useOutsideClick";
import {useDeterminePosition} from "./hook/useDeterminePosition";
import {DatePickerProps} from "./type/Types";
import '../index.css';
import {formatDate} from "./hook/useGenerateCalendar";
import Calendar from "./sub/Calendar";
import Buttons from "./sub/component/Buttons";


const JePeriodPicker:FC<DatePickerProps> =(
    {
        startDate,
        setStartDate,
        endDate,
        setEndDate,
        marked,
        onChange,
        style,
        placeholder,
        lang ='en',
        onClear,
        onSave,
        clickAndClose
    }
)=>{

    const ref = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useOutsideClick(ref);



    const labelRef = useRef<HTMLLabelElement>(null);
    const [dropdownPosition, updatePosition] = useDeterminePosition(labelRef);

    const now = new Date();
    const [startViewYear, setStartViewYear] = useState(now.getFullYear());
    const [startViewMonth, setStartViewMonth] = useState(now.getMonth());
    const nextMonthDate = new Date(startViewYear, startViewMonth + 1);
    const [endViewYear, setEndViewYear] = useState(nextMonthDate.getFullYear());
    const [endViewMonth, setEndViewMonth] = useState(nextMonthDate.getMonth());



    const handleSelect = (date: Date) => {
        let sDate :Date|undefined;
        let eDate :Date|undefined;
        if (!startDate && !endDate) {
            // 첫 번째 클릭 → startDate
            setStartDate?.(date);
            sDate = date
        } else if (startDate && !endDate) {
            // 두 번째 클릭 → endDate
            if (date.getTime() < startDate.getTime()) {
                // 거꾸로 클릭한 경우 → 교체
                setEndDate?.(startDate);
                eDate = startDate
                setStartDate?.(date);
                sDate = date
            } else {
                setEndDate?.(date);
                sDate = startDate
                eDate = date
            }
        } else {
            // 세 번째 클릭 → 초기화 후 startDate
            setStartDate?.(date);
            setEndDate?.(undefined);
            sDate = date
            eDate = undefined
        }
        onChange?.({startDate:sDate, endDate:eDate})
    };

    const calendarRef =  useRef<HTMLDivElement>(null);

    const handleOpen = () => {
        updatePosition();
        setOpen(prev => !prev);
    };


    const displayDate =
        startDate && endDate
            ? `${formatDate(startDate)} ~ ${formatDate(endDate)}`
            : startDate
                ? `${formatDate(startDate)} ~ 선택하세요`
                : placeholder ?? "날짜를 선택하세요";


    return (
        <div ref={ref} style={{ position: 'relative', width: style?.width ?? '140px'}}>
            <label
                ref={labelRef}
                style={style}
                htmlFor="js-datepicker"
                tabIndex={0}
                className={`js-datepicker`}
                onClick={handleOpen}
            >
                <FontAwesomeIcon
                    icon={faCalendarMinus}
                    className={`js-datepicker-calendar-icon`}
                />
                <span className={`js-datepicker-display`}>{displayDate} </span>
            </label>

            <input id={'js-datepicker'} type={'date'} className={`js-datepicker-input`} style={{position:'relative', ...style}} />

            {open && (
                <div
                    className={`js-datepicker-container`}
                    style={{
                        position: "absolute",
                        top: dropdownPosition === "bottom" ? "30px" : undefined,
                        bottom: dropdownPosition === "top" ? "55px" : undefined,

                        zIndex: 1000,
                        background:'white',
                        display:'flex',
                        alignItems: "stretch"
                    }}
                >
                    <div ref={calendarRef} style={{ flex: 1, display: 'flex', flexDirection: 'column', border: "1px solid #eaecee",}}>
                        <div style={{display:'grid', gridTemplateColumns: "1fr 1fr", gap:'25px' }}>
                            <Calendar
                                lang={lang}
                                startDate={startDate}
                                endDate={endDate}
                                marked={marked}
                                handleSelect={handleSelect}
                                today={now}
                                viewYear={startViewYear}
                                viewMonth={startViewMonth}
                                setViewYear={setStartViewYear}
                                setViewMonth={setStartViewMonth}
                            />
                            <Calendar
                                lang={lang}
                                startDate={startDate}
                                endDate={endDate}
                                handleSelect={handleSelect}
                                today={now}
                                viewYear={endViewYear}
                                viewMonth={endViewMonth}
                                setViewYear={setEndViewYear}
                                setViewMonth={setEndViewMonth}
                            />
                        </div>
                        { (onSave || onClear ) &&
                            <Buttons
                                onSave={onSave}
                                onClear={onClear}
                                today
                                onToday={()=> {
                                    setStartViewYear(now.getFullYear());
                                    setStartViewMonth(now.getMonth());
                                    setEndViewYear(now.getFullYear());
                                    setEndViewMonth(now.getMonth());
                                }}
                            />
                        }
                    </div>

                </div>
            )}
        </div>
    )
}
export default JePeriodPicker;