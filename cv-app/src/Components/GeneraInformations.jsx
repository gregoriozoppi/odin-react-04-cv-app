function GeneralInformations(props) {

    return (
        <>
            <section id="general_info">
                <div className="header">
                    <input type="text" placeholder="{props.placeholderText}..." className="search" />
                    <button type="button" className="search" id="edit_button">Edit</button>
                    <button type="button" className="search" id="submit_button">Submit</button>
                </div>
            </section>
        </>
    )
}

export default GeneralInformations


