import { Link } from 'react-router-dom'
import type { Order } from '../../types'
export default function OrdersTable({orders}:{orders:Order[]}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-700">
          <tr><th className="px-4 py-3">ID</th><th className="px-4 py-3">Клиент</th><th className="px-4 py-3">Email</th><th className="px-4 py-3">Статус</th><th className="px-4 py-3">Сумма</th><th className="px-4 py-3">Дата</th></tr>
        </thead>
        <tbody>
          {orders.map(o=>(
            <tr key={o.id} className="border-t border-slate-200 hover:bg-slate-50">
              <td className="px-4 py-3"><Link className="text-slate-900 underline" to={`/orders/${o.id}`}>{o.id}</Link></td>
              <td className="px-4 py-3">{o.customerName}</td>
              <td className="px-4 py-3">{o.email}</td>
              <td className="px-4 py-3">{o.status}</td>
              <td className="px-4 py-3">{o.amount.toLocaleString('ru-RU')} ₽</td>
              <td className="px-4 py-3">{new Date(o.createdAt).toLocaleString('ru-RU')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
