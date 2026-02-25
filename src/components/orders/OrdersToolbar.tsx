import Input from '../ui/Input'
import type { OrderStatus } from '../../types'

export default function OrdersToolbar({status,onStatus,search,onSearch}:{status:OrderStatus|'Все';onStatus:(v:OrderStatus|'Все')=>void;search:string;onSearch:(v:string)=>void}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="w-full sm:w-60">
        <label className="block">
          <div className="mb-1 text-sm font-medium text-slate-700">Статус</div>
          <select className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-300"
            value={status} onChange={(e)=>onStatus(e.target.value as any)}>
            <option value="Все">Все</option>
            <option value="Новый">Новый</option>
            <option value="В работе">В работе</option>
            <option value="Завершен">Завершен</option>
          </select>
        </label>
      </div>
      <div className="w-full sm:w-96">
        <Input label="Поиск по имени клиента" placeholder="Например: Иван" value={search} onChange={(e)=>onSearch(e.target.value)} />
      </div>
    </div>
  )
}
