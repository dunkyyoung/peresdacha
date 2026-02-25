import React from 'react'
export default function Card({title,children}:{title?:string;children:React.ReactNode}){return <div className='rounded-xl border border-slate-200 bg-white p-4 shadow-sm'>{title?<div className='mb-3 text-sm font-semibold text-slate-700'>{title}</div>:null}{children}</div>}
