import { useState,useEffect } from "react";
import { useDispatch } from "react-redux"
import { useNavigate,useParams } from "react-router"
import { deleteuser } from "../../store/usersreducer"


export default function DeleteUser(){

    const {id} = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();


    const deleteHandler = (e)=>{

            dispatch(deleteuser(Number(id)))
            .unwrap()
            .then(()=>{
                navigate('/');
            })
            .catch(err=>console.log(`Error in deleting ${id} `,err));
            
    }


    return(
        <div>
            <h3>Want to Delete this User ?</h3>
            <button type="button" onClick={deleteHandler}>Yes, Delete</button>
            <button type="button" onClick={()=>navigate('/')}>Cancle</button>
        </div>
    )

}