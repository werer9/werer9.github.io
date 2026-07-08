import { Button } from '#/components/ui/button'
import { createFileRoute } from '@tanstack/react-router'
import { Info } from 'lucide-react'
import { useState, useEffect } from 'react';

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <>
      <div className={`flex h-[calc(100vh-3.5rem)] w-full items-center justify-center transition-all duration-1000 ease-out transform
        ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="grid grid-flow-row grid-rows-2 place-content-center justify-center m-auto gap-2 md:gap-5">
          <div className='m-auto'>
            <h1 className='justify-center font-extrabold md:text-6xl text-3xl'>Caelan Murch</h1>
          </div>
          <div className='justify-center left-auto right-auto flex'>
            <Button size={'2xl'} className='text-2xl transition ease-initial duration-200'><Info /> Learn More</Button>
          </div>
        </div>
      </div >
    </>
  )
}
