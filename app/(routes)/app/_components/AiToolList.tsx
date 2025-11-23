import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const AiTools = [
  {
    name: 'AI Products Images',
    desc: 'Generate high-quality, professional product images.',
    banner: '/product-image.png',
    path:'/creative-ai-tools/product-images'
  },
  {
    name: 'AI Products Video',
    desc: 'Create engaging product showcase videos using AI.',
    banner: '/product-video.png',
    path:'/'
  },
  {
    name: 'AI Products With Avatar',
    desc: 'Bring your products to life with AI avatars.',
    banner: '/product-avatar.png',
    path:'/'
  }
];

function AiToolList() {
  return (
    
      <div>
        <h2 className='font-bold text-2xl mb-2'> Creative AI Tools</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3'>

      {AiTools.map((tool, index) => (
        <div key={index} className='flex item-center justify-between p-7 bg-zinc-800 round'>
          <div>
            <h2 className='font-bold text-2xl'>{tool.name}</h2>
            <p className='opacity-60 mt-2'>{tool.desc}</p>
            <Link href={tool.path}> 
            <Button className='mt-4'>Create Now</Button>
            </Link>
          </div>

          <Image
            src={tool.banner}
            alt={tool.name}
            width={300}
            height={300}
            className='w-[200px]'
          />

        </div>
      ))}
    </div>
    </div>
  )
}

export default AiToolList
