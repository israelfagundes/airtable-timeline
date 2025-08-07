import React, { useState } from 'react';

const TimelineItem = ({ item, startPixel, endPixel, zoom, onDragStart, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);

  const width = endPixel - startPixel;
  const isShort = width < 40;
  const showResizeHandles = width > 24 && zoom > 0.8;

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditName(item.name);
  };

  const handleNameSubmit = () => {
    if (editName.trim()) {
      onUpdate({ ...item, name: editName.trim() });
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleNameSubmit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditName(item.name);
    }
  };

  const handleBlur = () => {
    handleNameSubmit();
  };

  const handleMoveStart = (e) => {
    onDragStart(e, item, 'move');
  };

  const handleResizeStart = (e, type) => {
    e.stopPropagation();
    onDragStart(e, item, type);
  };

  return (
    <div
      className={`timeline-item ${isShort ? 'short' : ''}`}
      style={{
        left: startPixel,
        width: width,
        minWidth: isShort ? 60 : 'auto',
        position: 'absolute'
      }}
      onMouseDown={handleMoveStart}
      onDoubleClick={handleDoubleClick}
      title={`${item.name} (${item.start} to ${item.end})`}
    >
      {isEditing ? (
        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          onKeyDown={handleKeyPress}
          onBlur={handleBlur}
          autoFocus
          className="timeline-item-edit"
        />
      ) : (
        <span className="timeline-item-name">
          {item.name}
        </span>
      )}
      
      {showResizeHandles && (
        <>
          <div
            className="timeline-item-resize-handle timeline-item-resize-start"
            onMouseDown={(e) => handleResizeStart(e, 'resize-start')}
            title="Drag to resize start date"
          />
          <div
            className="timeline-item-resize-handle timeline-item-resize-end"
            onMouseDown={(e) => handleResizeStart(e, 'resize-end')}
            title="Drag to resize end date"
          />
        </>
      )}
    </div>
  );
};

export default TimelineItem;
