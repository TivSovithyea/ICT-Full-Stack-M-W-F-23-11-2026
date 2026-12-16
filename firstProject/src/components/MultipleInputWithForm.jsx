import React, { useState } from 'react'

function MultipleInputWithForm() {

    const [form, setForm] = useState({name: "", email: ""});

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value})
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(form);
    }

    return (
        <div>

            <form onSubmit={handleSubmit}>
                <input name="name" value={form.name} onChange={handleChange} />
                <input name="email" value={form.email} onChange={handleChange} />
                <button type="submit">Add</button>
            </form>

        </div>
    )
}

export default MultipleInputWithForm