import Button from '../ui/Button'
export default function Pagination({page,total,limit,onPage}:{page:number;total:number;limit:number;onPage:(p:number)=>void}) {
  const pages = Math.max(1, Math.ceil(total/limit))
  return (
    <div className="flex items-center justify-between">
      <div className="text-sm text-slate-600">Страница {page} из {pages} • Всего: {total}</div>
      <div className="flex gap-2">
        <Button variant="secondary" disabled={page<=1} onClick={()=>onPage(page-1)}>Назад</Button>
        <Button variant="secondary" disabled={page>=pages} onClick={()=>onPage(page+1)}>Вперёд</Button>
      </div>
    </div>
  )
}
