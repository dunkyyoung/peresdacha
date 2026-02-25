import React from 'react'
export default function Page({title,children}:{title:string;children:React.ReactNode}){return <div className='mx-auto max-w-6xl px-4 py-6'><div className='mb-4 text-xl font-bold'>{title}</div>{children}</div>}
