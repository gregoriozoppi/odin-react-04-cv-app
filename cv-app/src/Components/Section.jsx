import { useState } from 'react'

function Section(props) {

    const [text, setText] = useState(props.placeholderText);

    const handleEditText = (currentText) => {
        const editedText = window.prompt('Edit text', currentText);

        if (editedText !== null) {
            setText(editedText);
        }
    };

    return (
        <>
            <section id={props.id}>
                <div className="header">
                    <input type="text" placeholder={text} className="search" />
                    <button type="button" className="search" id="edit_button" onClick={() => handleEditText(text)}>Edit</button>
                    <button type="button" className="search" id="submit_button" onClick={() => console.log(text)}>Submit</button>
                </div>
            </section>
        </>
    )
}

export default Section


