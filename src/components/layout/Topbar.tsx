import { Link, useNavigate } from 'react-router-dom'
import Button from '../ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { useAppDispatch } from '../../hooks/useAppDispatch'
import { logout } from '../../store/authSlice'

export default function Topbar(){
  const {isAuthed,email}=useAuth()
  const d=useAppDispatch(); const nav=useNavigate()
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm font-bold text-slate-900">OrdersSPA</Link>
          {isAuthed ? (
            <div className="flex items-center gap-3 text-sm">
              <Link className="text-slate-700 hover:text-slate-900" to="/dashboard">Дашборд</Link>
              <Link className="text-slate-700 hover:text-slate-900" to="/orders">Заказы</Link>
            </div>
          ) : null}
        </div>
        <div className="flex items-center gap-3">
          {isAuthed ? (
            <>
              <div className="hidden text-sm text-slate-600 sm:block">{email}</div>
              <Button variant="secondary" onClick={()=>{d(logout()); nav('/login')}}>Выйти</Button>
            </>
          ) : (
            <Link to="/login"><Button>Войти</Button></Link>
          )}
        </div>
      </div>
    </div>
  )
}
