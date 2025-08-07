import React, { useMemo, useState, useRef } from 'react';
import { assignLanes } from './assignLanes.js';
import TimelineItem from './TimelineItem.js';
import './Timeline.css';

const BASE_PIXELS_PER_DAY = 24;

const Timeline = ({ items, setItems, zoom }) => {
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragType, setDragType] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const timelineRef = useRef(null);

  const dateRange = useMemo(() => {
    if (items.length === 0) return { min: new Date(), max: new Date() };
    const dates = items.flatMap(item => [new Date(item.start), new Date(item.end)]);
    const min = new Date(Math.min(...dates));
    const max = new Date(Math.max(...dates));
    min.setDate(min.getDate() - 7);
    max.setDate(max.getDate() + 7);
    return { min, max };
  }, [items]);

  const lanes = useMemo(() => assignLanes(items), [items]);

  const totalDays = useMemo(() => {
    return Math.ceil((dateRange.max - dateRange.min) / (1000 * 60 * 60 * 24));
  }, [dateRange]);

  const pixelsPerDay = BASE_PIXELS_PER_DAY * zoom;
  const timelineWidth = totalDays * pixelsPerDay;

  const dateToPixel = (date) => {
    const daysFromStart = (new Date(date) - dateRange.min) / (1000 * 60 * 60 * 24);
    return daysFromStart * pixelsPerDay;
  };

  const pixelToDate = (pixel) => {
    const daysFromStart = pixel / pixelsPerDay;
    const date = new Date(dateRange.min);
    date.setDate(date.getDate() + daysFromStart);
    return date.toISOString().split('T')[0];
  };

  const handleDragStart = (e, item, type = 'move') => {
    e.stopPropagation();
    setDraggedItem(item);
    setDragType(type);
    const rect = e.currentTarget.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const handleDrag = (e) => {
    if (!draggedItem || !timelineRef.current) return;
    e.preventDefault();
    const timelineRect = timelineRef.current.getBoundingClientRect();
    const x = e.clientX - timelineRect.left;
    if (dragType === 'move') {
      const itemWidth = (new Date(draggedItem.end) - new Date(draggedItem.start)) / (1000 * 60 * 60 * 24);
      const newStart = pixelToDate(x - dragOffset.x);
      const newEnd = new Date(newStart);
      newEnd.setDate(newEnd.getDate() + itemWidth);
      setItems(prev => prev.map(item =>
        item.id === draggedItem.id
          ? { ...item, start: newStart, end: newEnd.toISOString().split('T')[0] }
          : item
      ));
    } else if (dragType === 'resize-start') {
      const newStart = pixelToDate(x);
      const currentEnd = new Date(draggedItem.end);
      if (new Date(newStart) < currentEnd) {
        setItems(prev => prev.map(item =>
          item.id === draggedItem.id
            ? { ...item, start: newStart }
            : item
        ));
      }
    } else if (dragType === 'resize-end') {
      const newEnd = pixelToDate(x);
      const currentStart = new Date(draggedItem.start);
      if (new Date(newEnd) > currentStart) {
        setItems(prev => prev.map(item =>
          item.id === draggedItem.id
            ? { ...item, end: newEnd }
            : item
        ));
      }
    }
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragType(null);
    setDragOffset({ x: 0, y: 0 });
  };

  const dateLabels = useMemo(() => {
    const labels = [];
    const current = new Date(dateRange.min);
    const end = new Date(dateRange.max);
    
    while (current <= end) {
      labels.push({
        date: new Date(current),
        pixel: dateToPixel(current)
      });
      current.setDate(current.getDate() + 1);
    }
    
    const minSpacing = Math.max(20, pixelsPerDay * 0.8);
    const filteredLabels = labels.filter((label, index) => {
      if (index === 0) return true;
      const prevLabel = labels[index - 1];
      return (label.pixel - prevLabel.pixel) >= minSpacing;
    });
    
    return filteredLabels;
  }, [dateRange, pixelsPerDay, zoom]);

  const monthLabels = useMemo(() => {
    const months = [];
    const current = new Date(dateRange.min);
    const end = new Date(dateRange.max);
    
    while (current <= end) {
      const month = current.getMonth();
      const year = current.getFullYear();
      const monthKey = `${year}-${month}`;
      
      const firstDayOfMonth = new Date(year, month, 1);
      if (firstDayOfMonth >= dateRange.min && firstDayOfMonth <= dateRange.max) {
        months.push({
          month: monthKey,
          name: firstDayOfMonth.toLocaleDateString('en-US', { month: 'short' }),
          pixel: dateToPixel(firstDayOfMonth)
        });
      }
      
      current.setMonth(current.getMonth() + 1);
    }
    
    return months;
  }, [dateRange, pixelsPerDay, zoom]);

  return (
    <div className="timeline-container">
      <div 
        className="timeline-header" 
        style={{ 
          width: timelineWidth, 
          minWidth: timelineWidth, 
          position: 'relative',
          height: '60px'
        }}
      >
        {monthLabels.map((monthLabel, index) => (
          <div
            key={`month-${index}`}
            className="month-label"
            style={{
              left: monthLabel.pixel + (BASE_PIXELS_PER_DAY * 1.5),
              position: 'absolute',
              transform: 'translateX(-50%)',
              top: '5px',
              fontSize: '.8rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              zIndex: 6
            }}
          >
            {monthLabel.name}
          </div>
        ))}
        
        {dateLabels.map((label, index) => (
          <div
            key={index}
            className="date-label"
            style={{
              left: label.pixel,
              fontSize: `.8rem`,
              position: 'absolute',
              transform: 'translateX(-50%) translateY(-50%)',
              top: '60%',
              margin: '0 10px'
            }}
          >
            {label.date.getDate().toString()}
          </div>
        ))}
      </div>
      <div
        ref={timelineRef}
        className="timeline"
        style={{
          width: timelineWidth,
          minWidth: timelineWidth,
          position: 'relative',
        }}
        onMouseMove={handleDrag}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
      >
        {lanes.map((lane, laneIndex) => (
          <div key={laneIndex} className="timeline-lane">
            {lane.map((item) => {
              const startPixel = dateToPixel(item.start);
              const endPixel = dateToPixel(item.end);
              return (
                <TimelineItem
                  key={item.id}
                  item={item}
                  startPixel={startPixel}
                  endPixel={endPixel}
                  zoom={zoom}
                  onDragStart={handleDragStart}
                  onUpdate={(updatedItem) => {
                    setItems(prev => prev.map(i =>
                      i.id === updatedItem.id ? updatedItem : i
                    ));
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
