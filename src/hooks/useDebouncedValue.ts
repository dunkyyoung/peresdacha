import { useEffect, useState } from 'react'
export function useDebouncedValue<T>(value:T, delayMs:number):T{
  const [d,setD]=useState(value)
  useEffect(()=>{const id=window.setTimeout(()=>setD(value),delayMs); return ()=>window.clearTimeout(id)},[value,delayMs])
  return d
}
