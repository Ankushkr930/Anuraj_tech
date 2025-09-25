import React from 'react';
import enhance from '../hoc/wrapInputBox';

function InputBox(props) {
    // These props are all provided by your 'recompose' HOC
    const { 
        textValue, 
        handleTextChange, 
        dateValue, 
        handleDateChange, 
        handleSubmit 
    } = props;

    return (
        <form onSubmit={handleSubmit} className="input-box-form">
            <input 
                autoFocus
                type="text"
                className="form-control add-todo"
                placeholder="Add New"
                value={textValue}
                onChange={handleTextChange}
            />
            <input
                type="date"
                className="form-control add-todo-date"
                value={dateValue}
                onChange={handleDateChange}
            />
            <button type="submit" className="add-btn">Add</button>
        </form>
    );
}

export default enhance(InputBox);