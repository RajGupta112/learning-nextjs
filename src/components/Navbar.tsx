import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div>
      <nav className='container flex items-center justify-between mx-auto h-14'>
     <Link href="/"> <h1 className='font-bold text-xl'>Home</h1></Link>
        <div className='flex gap-2'>
          <Link href="/performence">Performence</Link>
          <Link href="/relibility">Relibility</Link>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
