/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { ModeToggle } from '@/components/theme'
import { buttonVariants } from '@/components/ui/button'

export const NavBar = () => {
  return (
    <nav className='flex justify-center items-center py-4'>
      <Link href='/' className={buttonVariants({ variant: 'ghost' })}>
        <img src='/Icon.svg' alt='ISO Archive' className='h-8 w-8' />
        ISO Archive
      </Link>
      <Link href='/os' className={buttonVariants({ variant: 'ghost' })}>OS List</Link>
      <Link href='/contact' className={buttonVariants({ variant: 'ghost' })}>Contact</Link>
      <div className='ml-auto flex gap-4'>
        <ModeToggle />
      </div>
    </nav>
  )
}
