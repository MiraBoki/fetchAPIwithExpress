import { createSlice,createAsyncThunk } from '@reduxjs/toolkit'
import axios from "axios";

const BASEURL = `http://localhost:5000/api/users`;

export const fetchusers = createAsyncThunk('data/fetchusers',async(obj,{rejectWithValue})=>{

  try{

    const response = await axios.get(BASEURL);

    return response.data;

  }catch(err){
    return rejectWithValue("Something went wrong! Try again." , err)    
  }

});



export const adduser = createAsyncThunk('data/adduser',async(obj,{rejectWithValue})=>{

  try{

    const response = await axios.post(BASEURL,obj);
    // console.log("API response:", response.data)    

    return response.data;

  }catch(err){
    return rejectWithValue("Something went wrong in add user.")    
  }

});


export const edituser = createAsyncThunk('data/edituser',async(obj,{rejectWithValue})=>{

  try{

    const response = await axios.put(`${BASEURL}/${obj.id}`,obj)

    return response.data;

  }catch(err){
    return rejectWithValue("Something went wrong in edit user." , err)    
  }

});


export const deleteuser = createAsyncThunk('data/deleteuser',async(id,{rejectWithValue})=>{

  try{

    await axios.delete(`${BASEURL}/${id}`)
    console.log(id);
    return id;

  }catch(err){
    return rejectWithValue("Something went wrong in delete user." , err)    
  }

});


export const userSlice = createSlice({
  name: 'users',

  initialState: {
    users:[],
    loading:false,
    errmsg:null
  },

  reducers: {


  },

  extraReducers: builder => {
    builder
      .addCase(fetchusers.pending, (state) => {
        console.log("pending");
        
        state.loading = true;
        state.errmsg = null;
      })
      .addCase(fetchusers.fulfilled, (state,action) => {
        console.log("fulfilled");

        state.loading = false;
        state.users = action.payload
      })
      .addCase(fetchusers.rejected, (state,action) => {
        console.log("rejected");

        state.errmsg = action.payload;
      })
      .addCase(adduser.fulfilled, (state,action) => {
        console.log("user added");
        state.users.push(action.payload);
        state.loading = false;
      })
      .addCase(edituser.fulfilled, (state,action) => {
        console.log("user edited");

      })
      .addCase(deleteuser.fulfilled, (state,action) => {
        console.log("user deleted");
        state.users = state.users.filter(user=> user.id !== action.payload);
      })
  }
  
})


export default userSlice.reducer