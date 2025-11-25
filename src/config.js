export const AVAILABLE_WIDGETS = [
{ id: "weather", title: "Weather" },
{ id: "todo", title: "To-Do" },
{ id: "notes", title: "Notes" },
{ id: "news", title: "News" },
{ id: "calendar", title: "Calendar" },
];


export const DEFAULT_LAYOUT = [
{ i: 'weather', x: 0, y: 0, w: 3, h: 2 },
{ i: 'todo', x: 3, y: 0, w: 3, h: 2 },
{ i: 'notes', x: 0, y: 2, w: 3, h: 2 },
{ i: 'news', x: 3, y: 2, w: 6, h: 3 },
{ i: 'calendar', x: 0, y: 4, w: 6, h: 3 }
];


export const widgetTitle = id => AVAILABLE_WIDGETS.find(w => w.id === id)?.title || id;