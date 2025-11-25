import React from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import WidgetCard from '../components/WidgetCard';
import ThemeToggle from '../components/ThemeToggle';

const ResponsiveGridLayout = WidthProvider(Responsive);

export default function DashboardLayout({ layout, setLayout, widgets, removeWidget }) {

    const handleLayoutChange = (newLayout) => {
        setLayout(newLayout);
        localStorage.setItem("user_layout", JSON.stringify(newLayout));
    };

    return (
        <ResponsiveGridLayout
            className="layout flex-1"
            layouts={{ lg: layout }}
            breakpoints={{ lg: 1200, md: 996, sm: 768 }}
            cols={{ lg: 12, md: 10, sm: 6 }}
            rowHeight={60}

            isResizable={true}
            resizeHandles={['se', 'e', 's']}
            draggableHandle=".card-title"

            compactType={null}
            preventCollision={false}

            onLayoutChange={handleLayoutChange}
        >
            {widgets.map(id => (
                <div key={id} data-grid={layout.find(l => l.i === id)}>
                    <WidgetCard id={id} onRemove={() => removeWidget(id)} />
                </div>
            ))}
            <ThemeToggle />
        </ResponsiveGridLayout>

    );
}
