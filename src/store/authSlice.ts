import { createSlice, PayloadAction } from '@reduxjs/toolkit'
type AuthState={token:string|null;email:string|null}
const TOKEN='orders_spa_token'; const EMAIL='orders_spa_email'
const initialState:AuthState={token:localStorage.getItem(TOKEN), email:localStorage.getItem(EMAIL)}
const slice=createSlice({
  name:'auth', initialState,
  reducers:{
    loginSuccess(s,a:PayloadAction<{token:string;email:string}>){s.token=a.payload.token;s.email=a.payload.email;localStorage.setItem(TOKEN,a.payload.token);localStorage.setItem(EMAIL,a.payload.email)},
    logout(s){s.token=null;s.email=null;localStorage.removeItem(TOKEN);localStorage.removeItem(EMAIL)},
  }
})
export const {loginSuccess,logout}=slice.actions
export default slice.reducer
