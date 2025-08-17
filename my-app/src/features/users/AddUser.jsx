import { useState } from "react";
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router"
import { adduser } from "../../store/usersreducer"


export default function AddUser(){

    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();


    const submitHandler = async(e)=>{
        e.preventDefault();

        try{

            await dispatch(adduser({name,email})).unwrap();
            console.log("useradded");
            
            navigate('/');

        }catch(err){
            console.log(`Something went wrong while adding user `, err);
        }
    }

    return(
        <div>
            <h3>Add new user</h3>
            <form onSubmit={submitHandler}>
                <input type="text" placeholder="Enter your name" value={name} onChange={(e)=>setName(e.target.value)} />
                <input type="email" placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                <button type="submit">Submit</button>
            </form>

        </div>
    )

}