import React from 'react';
import CheckBox from './CheckBox';

// Simple date formatting without external libraries
const formatDueDate = (dateString) => {
    if (!dateString) return '';
    
    const dueDate = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    // Compare dates (ignore time)
    if (dueDate.toDateString() === today.toDateString()) return 'Today';
    if (dueDate.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
    if (dueDate < today) return 'Overdue';
    
    // Format as "MMM DD" (e.g., "Jun 15")
    return dueDate.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
    });
};

export default function TodoItem(props) {
    const {data, changeStatus} = props;
    const handleChange = (checked) => changeStatus(data.id, checked);
    
    // Check if todo is overdue
    const isOverdue = data.dueDate && new Date(data.dueDate) < new Date() && !data.completed;
    const className = 'todo-item ui-state-default ' + 
                     (data.completed === true ? 'completed' : 'pending') +
                     (isOverdue ? ' overdue' : '');

    return (
        <li className={className}>
            <div className="checkbox">
                <label>
                    <CheckBox checked={data.completed} onChange={handleChange}/> 
                    {data.text}
                    {data.dueDate && (
                        <span className="due-date" style={{
                            marginLeft: '10px', 
                            color: isOverdue ? 'red' : '#666',
                            fontSize: '0.9em'
                        }}>
                            📅 {formatDueDate(data.dueDate)}
                        </span>
                    )}
                </label>
            </div>
        </li>
    );
}