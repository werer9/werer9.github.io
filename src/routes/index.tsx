import { Button } from '#/components/ui/button'
import { createFileRoute } from '@tanstack/react-router'
import { Info } from 'lucide-react'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <div className='flex h-screen w-screen items-center justify-center'>
        <div className="grid grid-flow-row grid-rows-2 place-content-center justify-center m-auto gap-5">
          <div>
            <h1 className='justify-center font-extrabold text-6xl'>Caelan Murch</h1>
          </div>
          <div className='justify-center left-auto right-auto flex'>
            <Button size={'2xl'} className='text-2xl'><Info /> Learn More</Button>
          </div>
        </div>
      </div>
    </>
  )
}
