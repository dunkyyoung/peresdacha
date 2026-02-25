import Button from './Button'
export default function Alert({title,message,onRetry}:{title:string;message:string;onRetry?:()=>void}){
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-4">
      <div className="font-semibold text-red-800">{title}</div>
      <div className="mt-1 text-sm text-red-700">{message}</div>
      {onRetry ? <div className="mt-3"><Button variant="secondary" onClick={onRetry}>Повторить</Button></div> : null}
    </div>
  )
}
