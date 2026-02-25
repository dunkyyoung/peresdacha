import { useEffect, useState } from 'react'
import Page from '../components/layout/Page'
import OrdersToolbar from '../components/orders/OrdersToolbar'
import OrdersTable from '../components/orders/OrdersTable'
import Pagination from '../components/orders/Pagination'
import Skeleton from '../components/ui/Skeleton'
import Alert from '../components/ui/Alert'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useGetOrdersQuery } from '../services/api'
import type { OrderStatus } from '../types'

export default function OrdersPage(){
  const [status,setStatus]=useState<OrderStatus|'Все'>('Все')
  const [search,setSearch]=useState('')
  const debounced=useDebouncedValue(search,400)
  const [page,setPage]=useState(1)
  const limit=10

  useEffect(()=>{ setPage(1) },[status,debounced])

  const q=useGetOrdersQuery({page,limit,status,q:debounced})

  return (
    <Page title="Заказы">
      <div className="space-y-4">
        <OrdersToolbar status={status} onStatus={setStatus} search={search} onSearch={setSearch} />
        {q.isError ? <Alert title="Ошибка загрузки заказов" message="Проверьте, запущен ли JSON Server (npm run start)." onRetry={()=>q.refetch()} /> :
         q.isLoading ? <div className="space-y-3"><Skeleton className="h-12 w-full" /><Skeleton className="h-64 w-full" /></div> :
         <>
          <OrdersTable orders={q.data?.data ?? []} />
          <Pagination page={page} total={q.data?.total ?? 0} limit={limit} onPage={setPage} />
         </>
        }
      </div>
    </Page>
  )
}
