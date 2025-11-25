import React from "react";
import WeatherWidget from "./widgets/WeatherWidget";
import TodoWidget from "./widgets/TodoWidget";
import NotesWidget from "./widgets/NotesWidget";
import NewsWidget from "./widgets/NewsWidget";
import CalendarWidget from "./widgets/CalendarWidget";
import { widgetTitle } from "../config";

export default function WidgetCard({ id, onRemove }) {
    return (
        <div className="p-2 bg-white dark:bg-gray-800 text-black dark:text-white rounded-lg shadow h-full flex flex-col">

            {/* HEADER + CLOSE BUTTON */}
            <div className="flex items-center justify-between mb-2 card-title cursor-move">
                <h3 className="font-semibold">{widgetTitle(id)}</h3>

                <button
                    className="text-red-500 text-xl font-bold"
                    onClick={(e) => {
                        e.stopPropagation();  // stop drag event from capturing click
                        onRemove();
                    }}
                >
                    ✕
                </button>

            </div>

            {/* WIDGET CONTENT */}
            <div className="flex-1 overflow-auto">
                {id === "weather" && <WeatherWidget />}
                {id === "todo" && <TodoWidget />}
                {id === "notes" && <NotesWidget />}
                {id === "news" && <NewsWidget />}
                {id === "calendar" && <CalendarWidget />}
            </div>
        </div>
    );
}
