import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Page from '../components/layout/Page'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import { useAppDispatch } from '../hooks/useAppDispatch'
import { loginSuccess } from '../store/authSlice'

function isValidEmail(email:string){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)}

export default function LoginPage(){
  const [email,setEmail]=useState('admin@example.com')
  const [password,setPassword]=useState('123456')
  const [touched,setTouched]=useState(false)
  const dispatch=useAppDispatch()
  const nav=useNavigate()

  const errors=useMemo(()=>{const e:{email?:string;password?:string}={}
    if(!isValidEmail(email)) e.email='Введите корректный email'
    if(password.trim().length<6) e.password='Пароль должен быть минимум 6 символов'
    return e
  },[email,password])

  const canSubmit=Object.keys(errors).length===0

  return (
    <Page title="Авторизация">
      <div className="mx-auto max-w-md">
        <Card title="Вход в систему">
          <div className="flex flex-col gap-3">
            <Input label="Email" value={email} onChange={(e)=>setEmail(e.target.value)} onBlur={()=>setTouched(true)} error={touched?errors.email:undefined} />
            <Input label="Пароль" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} onBlur={()=>setTouched(true)} error={touched?errors.password:undefined} />
            <Button disabled={!canSubmit} onClick={()=>{setTouched(true); if(!canSubmit) return; dispatch(loginSuccess({token: crypto.randomUUID(), email})); nav('/dashboard')}}>Войти</Button>
            <div className="text-xs text-slate-500">Демо: admin@example.com / 123456</div>
          </div>
        </Card>
      </div>
    </Page>
  )
}
