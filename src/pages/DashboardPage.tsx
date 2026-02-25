import Page from '../components/layout/Page'
import Card from '../components/ui/Card'
import Skeleton from '../components/ui/Skeleton'
import Alert from '../components/ui/Alert'
import { useGetStatsQuery, useGetOrdersQuery } from '../services/api'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts'

function money(v:number){return v.toLocaleString('ru-RU')+' ₽'}

export default function DashboardPage(){
  const stats=useGetStatsQuery()
  const recent=useGetOrdersQuery({page:1, limit:14, status:'Все', q:''})

  return (
    <Page title="Дашборд">
      {stats.isError ? <Alert title="Ошибка загрузки статистики" message="Проверьте, запущен ли mock API (json-server)." onRetry={()=>stats.refetch()} /> : null}

      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Общее кол-во заказов">{stats.isLoading ? <Skeleton className="h-7 w-24" /> : <div className="text-2xl font-bold">{stats.data?.totalOrders ?? '—'}</div>}</Card>
        <Card title="Выручка">{stats.isLoading ? <Skeleton className="h-7 w-40" /> : <div className="text-2xl font-bold">{stats.data ? money(stats.data.revenue) : '—'}</div>}</Card>
        <Card title="Активные клиенты">{stats.isLoading ? <Skeleton className="h-7 w-24" /> : <div className="text-2xl font-bold">{stats.data?.activeCustomers ?? '—'}</div>}</Card>
      </div>

      <div className="mt-4">
        <Card title="Динамика сумм последних заказов">
          {recent.isError ? <Alert title="Ошибка загрузки графика" message="Не удалось загрузить данные." onRetry={()=>recent.refetch()} /> :
          recent.isLoading ? <div className="space-y-2"><Skeleton className="h-4 w-40" /><Skeleton className="h-48 w-full" /></div> :
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={(recent.data?.data ?? []).slice().reverse().map(o=>({date:new Date(o.createdAt).toLocaleDateString('ru-RU',{month:'short',day:'2-digit'}), amount:o.amount}))}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="amount" />
              </LineChart>
            </ResponsiveContainer>
          </div>}
        </Card>
      </div>
    </Page>
  )
}
