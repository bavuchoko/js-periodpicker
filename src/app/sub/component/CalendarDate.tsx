import {CalendarProps, weekdays} from "../../type/Types";
import {FC} from "react";
import {generateCalendar} from "../../hook/useGenerateCalendar";

interface CalendarDateProps extends CalendarProps {

}


const CalendarDate:FC<CalendarDateProps> = (props) => {
    const days = generateCalendar(props.viewYear, props.viewMonth);

    return (
        <>
            {/* 요일 */}
            <div className="js-datepicker-calendar-days">
                {weekdays[props.lang].map((day, idx) => (
                    <div
                        key={day}
                        className={
                            idx === 0
                                ? "js-datepicker-sunday"
                                : idx === 6
                                    ? "js-datepicker-saturday"
                                    : ''
                        }
                    >
                        {day}
                    </div>
                ))}
            </div>

            {/* 날짜 */}
            <div className="js-datepicker-calendar-days">
                {days.map((day, idx) => {
                    if (!day) return <div key={idx} />;

                    const isToday =
                        props.today?.getFullYear() === day.getFullYear() &&
                        props.today?.getMonth() === day.getMonth() &&
                        props.today?.getDate() === day.getDate();

                    const isStart =
                        props.startDate &&
                        day.toDateString() === props.startDate.toDateString();

                    const isEnd =
                        props.endDate &&
                        day.toDateString() === props.endDate.toDateString();

                    const isMarked =
                        props.marked?.some(markedDate =>
                            markedDate.toDateString() === day.toDateString()
                        ) ?? false;

                    let inRange = false;
                    if (props.startDate && props.endDate) {
                        const t = day.getTime();
                        inRange =
                            t >= props.startDate.getTime() &&
                            t <= props.endDate.getTime();
                    }


                    return (
                        <div
                            key={idx}
                            onClick={() => props.handleSelect(day)}
                            className={`
                            ${inRange ? "js-datepicker-inRange " : ""}
                            ${isStart || isEnd ? "js-datepicker-selected-inRange" : ""}
                            ${isStart ? "js-datepicker-selected-start" : ""}
                            ${isEnd ? "js-datepicker-selected-end" : ""}
                            `}
                        >
                            <div className={`js-datepicker-calendar-date js-datepicker-date-${weekdays["en"][idx % 7]}
                            ${isToday ? "js-datepicker-today" : ""}
                            ${isStart ? "js-datepicker-selected" : ""}
                            ${isMarked ? "js-datepicker-marked" : ""}
                            ${isEnd ? "js-datepicker-selected" : ""}
                            js-datepicker-date-${day.getDate()}
                            `}>
                                {day.getDate()}
                            </div>

                        </div>
                    );
                })}
            </div>
        </>
    )
}
export default CalendarDate;