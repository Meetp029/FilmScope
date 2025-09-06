import { createSlice} from "@reduxjs/toolkit";

const initialState = {
  users: JSON.parse(localStorage.getItem("users")) || [],  
  currentUser: JSON.parse(localStorage.getItem("currentUser")) || null,
  isAuthenticated: !!localStorage.getItem("currentUser"), 
};


const authSlice=createSlice({
    name:'auth',
    initialState,
    reducers:{
        signupUser:(state,action)=>{
            state.users.push(action.payload);
            localStorage.setItem("users", JSON.stringify(state.users));    
        },
        loginUser:(state,action)=>{
            const {username,password}=action.payload;
            const user=state.users.find((u)=>u.username===username && u.password===password)
            if(user){
                state.currentUser=user;
                state.isAuthenticated=true;
                 localStorage.setItem("currentUser", JSON.stringify(user));  
            }else {
                     alert("Invalid username or password!");
                 }
        },
        logoutUser:(state,action)=>{
            state.currentUser=null;
            state.isAuthenticated=false;
             localStorage.removeItem("currentUser");
        }
    }
})

export const {signupUser,loginUser,logoutUser}=authSlice.actions
export default authSlice.reducer