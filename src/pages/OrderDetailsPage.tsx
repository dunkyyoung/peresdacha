import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Page from '../components/layout/Page'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Skeleton from '../components/ui/Skeleton'
import Alert from '../components/ui/Alert'
import { useGetOrderByIdQuery, useUpdateOrderMutation } from '../services/api'
import type { OrderStatus } from '../types'

export default function OrderDetailsPage(){
  const { id } = useParams()
  const orderId = Number(id)
  const nav=useNavigate()
  const orderQ=useGetOrderByIdQuery(orderId, { skip: Number.isNaN(orderId) })
  const [update, upd]=useUpdateOrderMutation()
  const [touched,setTouched]=useState(false)

  const init=useMemo(()=>({
    customerName: orderQ.data?.customerName ?? '',
    email: orderQ.data?.email ?? '',
    amount: String(orderQ.data?.amount ?? 0),
    status: (orderQ.data?.status ?? 'Новый') as OrderStatus,
  }),[orderQ.data])

  const [customerName,setCustomerName]=useState(init.customerName)
  const [email,setEmail]=useState(init.email)
  const [amount,setAmount]=useState(init.amount)
  const [status,setStatus]=useState<OrderStatus>(init.status)

  if(orderQ.data && !touched && customerName!==orderQ.data.customerName){
    setCustomerName(orderQ.data.customerName); setEmail(orderQ.data.email); setAmount(String(orderQ.data.amount)); setStatus(orderQ.data.status)
  }

  const errors=useMemo(()=>{
    const e:{customerName?:string;email?:string;amount?:string}={}
    if(customerName.trim().length<2) e.customerName='Введите имя (мин. 2 символа)'
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email='Введите корректный email'
    const n=Number(amount); if(!Number.isFinite(n)||n<=0) e.amount='Сумма должна быть больше 0'
    return e
  },[customerName,email,amount])

  const canSave=Object.keys(errors).length===0 && !upd.isLoading

  return (
    <Page title={`Заказ #${orderId}`}>
      <div className="mb-4"><Button variant="secondary" onClick={()=>nav('/orders')}>← Назад к списку</Button></div>

      {orderQ.isError ? <Alert title="Ошибка загрузки заказа" message="Заказ не найден или сервер недоступен." onRetry={()=>orderQ.refetch()} /> :
       orderQ.isLoading ? <div className="space-y-3"><Skeleton className="h-10 w-64" /><Skeleton className="h-64 w-full" /></div> :
       <Card title="Редактирование заказа">
        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Имя клиента" value={customerName} onChange={(e)=>{setTouched(true); setCustomerName(e.target.value)}} error={touched?errors.customerName:undefined}/>
          <Input label="Email" value={email} onChange={(e)=>{setTouched(true); setEmail(e.target.value)}} error={touched?errors.email:undefined}/>
          <Input label="Сумма (₽)" value={amount} onChange={(e)=>{setTouched(true); setAmount(e.target.value)}} error={touched?errors.amount:undefined}/>
          <label className="block">
            <div className="mb-1 text-sm font-medium text-slate-700">Статус</div>
            <select className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-300"
              value={status} onChange={(e)=>{setTouched(true); setStatus(e.target.value as OrderStatus)}}>
              <option value="Новый">Новый</option>
              <option value="В работе">В работе</option>
              <option value="Завершен">Завершен</option>
            </select>
          </label>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <Button disabled={!canSave} onClick={async ()=>{
            setTouched(true); if(!canSave) return
            await update({ id: orderId, customerName: customerName.trim(), email: email.trim(), amount: Number(amount), status }).unwrap()
          }}>
            {upd.isLoading ? 'Сохранение…' : 'Сохранить'}
          </Button>
          {upd.isSuccess ? <div className="text-sm text-green-700">Сохранено ✅</div> : null}
          {upd.isError ? <div className="text-sm text-red-700">Ошибка сохранения</div> : null}
        </div>
       </Card>
      }
    </Page>
  )
}
