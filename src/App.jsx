import React, { useEffect, useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider, useAuth } from "./context/AuthContext";

import Sidebar from "./components/Sidebar";
import DashboardLayout from "./layout/DashboardLayout";
import ThemeToggle from "./components/ThemeToggle";
import AuthPage from "./pages/AuthPage";   // <-- Your Auth Page

function AppContent() {
  const { user } = useAuth();

  const [widgets, setWidgets] = useState([]);
  const [layout, setLayout] = useState([]);

  // Load dashboard when user logs in
  useEffect(() => {
  if (user) {
    const savedWidgets =
      JSON.parse(localStorage.getItem(`widgets_${user.username}`)) || [];

    let savedLayout =
      JSON.parse(localStorage.getItem(`layout_${user.username}`)) || [];

    // Filter broken entries
    savedLayout = savedLayout.filter(
      (l) =>
        l &&
        typeof l.x === "number" &&
        typeof l.y === "number" &&
        typeof l.w === "number" &&
        typeof l.h === "number"
    );

    // Fix missing values
    savedLayout = savedLayout.map((l, index) => ({
      ...l,
      x: typeof l.x === "number" ? l.x : 0,
      y: typeof l.y === "number" ? l.y : index * 2,
      w: typeof l.w === "number" ? l.w : 4,
      h: typeof l.h === "number" ? l.h : 2,
    }));

    console.log("CLEANED LAYOUT", savedLayout);

    setWidgets(savedWidgets);
    setLayout(savedLayout);
  }
}, [user]);


  // Prevent adding widget without logging in
  const addWidget = (id) => {
  if (!user) {
    alert("Please login first!");
    return;
  }

  if (!widgets.includes(id)) {
    const newWidgets = [...widgets, id];

    const newLayoutItem = {
      i: id,
      x: 0,
      y: layout.length * 2, // always a number
      w: 4,
      h: 2,
    };

    const newLayout = [...layout, newLayoutItem];

    setWidgets(newWidgets);
    setLayout(newLayout);

    localStorage.setItem(`widgets_${user.username}`, JSON.stringify(newWidgets));
    localStorage.setItem(`layout_${user.username}`, JSON.stringify(newLayout));
  }
};


  const removeWidget = (id) => {
    const updatedWidgets = widgets.filter((w) => w !== id);
    const updatedLayout = layout.filter((l) => l.i !== id);

    setWidgets(updatedWidgets);
    setLayout(updatedLayout);

    localStorage.setItem(`widgets_${user.username}`, JSON.stringify(updatedWidgets));
    localStorage.setItem(`layout_${user.username}`, JSON.stringify(updatedLayout));
  };

  // ⛔ IF USER NOT LOGGED IN → SHOW LOGIN PAGE
  if (!user) return <AuthPage />;

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 p-4 gap-4">
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </div>

      <Sidebar widgets={widgets} addWidget={addWidget} removeWidget={removeWidget} />

      <DashboardLayout
        layout={layout}
        setLayout={(l) => {
          setLayout(l);
          if (user) {
            localStorage.setItem(`layout_${user.username}`, JSON.stringify(l));
          }
        }}
        widgets={widgets}
        removeWidget={removeWidget}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </AuthProvider>
  );
}
