import { compose, withState, withHandlers } from 'recompose';

export default compose(
    // Adds state for the text input
    withState('textValue', 'setTextValue', ''), 
    
    // Adds state for the date input
    withState('dateValue', 'setDateValue', ''),

    // Adds all the event handlers
    withHandlers({
        handleTextChange: ({ setTextValue }) => e => {
            setTextValue(e.target.value);
        },
        handleDateChange: ({ setDateValue }) => e => {
            setDateValue(e.target.value);
        },
        handleSubmit: ({ addNew, setTextValue, setDateValue, textValue, dateValue }) => e => {
            e.preventDefault();
            const text = textValue.trim();

            if (text) {
                // Pass a single object with all the new data
                addNew({
                    text: text,
                    dueDate: dateValue,
                    completed: false
                });

                // Clear both inputs
                setTextValue('');
                setDateValue('');
            }
        }
    })
);