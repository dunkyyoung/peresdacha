import { useSelector } from 'react-redux'
import type { RootState } from '../store/store'
export function useAuth(){const token=useSelector((s:RootState)=>s.auth.token);const email=useSelector((s:RootState)=>s.auth.email);return {isAuthed:Boolean(token),token,email}}
