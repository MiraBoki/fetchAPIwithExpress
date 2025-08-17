import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux"
import { Link } from "react-router"
import {fetchusers} from "../../store/usersreducer"


export default function UserList(){

    const users = useSelector(state=>state.users.users);
    const dispatch = useDispatch();

    useEffect(()=>{
        
        dispatch(fetchusers())
        .unwrap()
        .then(response=>{
            console.log(response);
        })

    },[])

    return(
        <div>

            <h3>Users List</h3>
            <Link to="/add">Create New User</Link>
            <ul>
            { users.map(user=>(
                <li key={user.id}>
                    <strong>{user.name} : {user.email}</strong>
                    <Link to={`/edit/${user.id}`}>Edit</Link>
                    <Link to={`/delete/${user.id}`}>Delete</Link>
                </li>
            )) }
            </ul>

        </div>
    )

}