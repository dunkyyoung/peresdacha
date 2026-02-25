import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { DashboardStats, Order, OrderStatus } from '../types'
const baseUrl='http://localhost:3001'
export const api=createApi({
  reducerPath:'api',
  baseQuery: fetchBaseQuery({ baseUrl }),
  tagTypes:['Orders','Stats'],
  endpoints:(b)=>({
    getStats: b.query<DashboardStats, void>({ query:()=>'/stats', providesTags:['Stats'] }),
    getOrders: b.query<{data:Order[]; total:number},{page:number;limit:number;status?:OrderStatus|'Все';q?:string}>({
      async queryFn(arg,_a,_e,fetchWithBQ){
        const p=new URLSearchParams()
        p.set('_page',String(arg.page)); p.set('_limit',String(arg.limit))
        p.set('_sort','createdAt'); p.set('_order','desc')
        if(arg.status && arg.status!=='Все') p.set('status',arg.status)
        if(arg.q) p.set('q',arg.q)
        const res=await fetchWithBQ(`/orders?${p.toString()}`)
        if(res.error) return { error: res.error as any }
        const meta=(res.meta as any)
        const totalHeader=meta?.response?.headers?.get('X-Total-Count')
        const total=totalHeader?Number(totalHeader):(res.data as Order[]).length
        return { data: { data: res.data as Order[], total } }
      },
      providesTags:(r)=> r ? [...r.data.map(o=>({type:'Orders' as const, id:o.id})), {type:'Orders' as const, id:'LIST'}] : [{type:'Orders' as const, id:'LIST'}],
    }),
    getOrderById: b.query<Order, number>({ query:(id)=>`/orders/${id}`, providesTags:(_r,_e,id)=>[{type:'Orders',id}] }),
    updateOrder: b.mutation<Order, Partial<Order>&{id:number}>({
      query:({id,...patch})=>({url:`/orders/${id}`, method:'PATCH', body:patch}),
      invalidatesTags:(_r,_e,a)=>[{type:'Orders',id:a.id},{type:'Orders',id:'LIST'},'Stats'],
    }),
  })
})
export const { useGetStatsQuery, useGetOrdersQuery, useGetOrderByIdQuery, useUpdateOrderMutation } = api
