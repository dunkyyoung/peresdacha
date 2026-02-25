import React from 'react'
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary'|'secondary' }
export default function Button({variant='primary',className='',...props}:Props){
  const base='inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition disabled:opacity-50'
  const styles=variant==='primary'?'bg-slate-900 text-white hover:bg-slate-800':'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50'
  return <button className={`${base} ${styles} ${className}`} {...props} />
}
