
import { useState } from "react";


function SignUpForm(){

    const [form, setForm] = useState({name:'',email:'', password:''});

    const handleSubmit = (e)=> {
        e.preventDefault();
        console.log(form);
    };

    return (
        <form onSubmit={handleSubmit}>

            <label htmlFor="">Name : </label>
            <input type="text" value={form.name} onChange={(e) =>setForm({...form, name: e.target.value})}/> <br /><br />
            <label htmlFor="">Email : </label>
            <input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}/><br /><br />
            <label htmlFor="">Password : </label>
            <input type="password" value={form.password} onChange={ (e) => setForm({...form, password: e.target.value})} />

            <button type="submit">Sign in</button>


        </form>
    );

};

export default SignUpForm;