"use client"
import { ImagePlay, ImagePlus, Monitor, Smartphone, Sparkle, Square } from 'lucide-react'
import React, { useState } from 'react'
import Image from 'next/image'     // ✅ FIXED (required)
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'
const sampleProduct = [
    '/headphone.png',
    '/juice-can.png', 
    '/burger.png', 
    
]
function FormInput() {
    const [preview, setPreview] = useState<string | null>();
    const onFileSelect = (files: FileList | null) => {
        if (!files || files.length === 0) return;
        const file = files[0];
        if (file.size > 5 * 1024 * 1024) {
            alert("File size exceeds 5MB");
            return;
        }
        setPreview(URL.createObjectURL(file));
    };

    return (
        <div>
            <div>
                <h2 className='font-semibold'> 1. Upload product Image</h2>
                <div>
                    <label 
                        htmlFor="imageUpload"
                        className='mt-2 border-dashed border-2 rounded-xl flex flex-col p-4 items-center justify-center min-h-[200px] cursor-pointer'
                    >
                        {
                            !preview ? 
                            <div className='flex flex-col items-center gap-3'>
                                <ImagePlus className='h-8 w-8 opacity-40'/>
                                <h2 className='text-xl'> Click here to upload Image</h2>
                                <p className='opacity-45'> upload image upto 5MB</p>
                            </div>
                            :
                            <Image 
                                src={preview} 
                                alt='preview' 
                                width={300} 
                                height={300} 
                                className='w-full h-full max-h-[200px] object-contain rounded-lg '
                            />
                        }
                    </label>

                    <input 
                        type='file' 
                        id="imageUpload" 
                        className='hidden' 
                        accept='image/*' 
                        onChange={(event) => onFileSelect(event.target.files)}
                    />
                </div>
                  {/*sample product */}
                  <div>
                <h2 className='opacity-40 text-center mt-3'> Select Sample Product to try</h2>
                <div className='flex gap-5 items-center'>
                   { sampleProduct.map((product,index)=>(
                    <Image src={product} alt={product} width={100} height={100} key={index}
                    className='w-[60px] h-[60px] rounded-lg cursor-pointer hover:scale-105 transition-all'
                    onClick={()=>setPreview(product)}
                    />

                   ))}
                </div>
                </div>
                <div className='mt-8'>
                    <h2 className='font-semibold'> 2.Enter product description</h2>
                    <Textarea placeholder='tell me more adout the product and you want to display ' 
                    className='min-h-[150px] mt-2'
                    />
                </div>
                 <div className='mt-8'>
                    <h2 className='font-semibold'> 3.Select Image size</h2>
                    <Select>
               <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Resolution" />
               </SelectTrigger>
                  <SelectContent>
               <SelectItem value="1024x1024">
                <div className='flex items-center gap-2'>
                    <Square className='h-4 w-4'/>
                    <span >1:1</span>
                </div>
               </SelectItem>
                 <SelectItem value="1535x1024">
                    <div className='flex items-center gap-2'>
                    <Monitor className='h-4 w-4'/>
                    <span >16:9</span>
                </div>
                 </SelectItem>
                 <SelectItem value="1024x1536">
                    <div className='flex items-center gap-2'>
                    <Smartphone className='h-4 w-4'/>
                    <span >9:16</span>
                </div>
                 </SelectItem>
              </SelectContent>
           </Select>
                    
                </div>
            </div>
            <Button className='mt-10 w-full'><Sparkle/> Generate</Button>
            <h2 className='mt-1 text-sm opacity-35 text-center'>5 Credit to Generate</h2>
        </div>
    )
}

export default FormInput
