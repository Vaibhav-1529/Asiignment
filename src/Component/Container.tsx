import React from 'react'
import ImageGroup from './ImageGroup'
import ContentBox from './ContentBox'

function Container() {
  return (
    <div className='w-[600px] h-auot p-8 bg-black flex justify-between items-center'>
        <div className='flex justify-start gap-2'>
            <ImageGroup/>
            <ContentBox/>
        </div>
        <div>
            <img width="70px" height="70px" className='rounded-full' src="https://images.pexels.com/photos/27867019/pexels-photo-27867019.jpeg?cs=srgb&dl=pexels-stevedoessteve-27867019.jpg&fm=jp" alt="" />
        </div>
    </div>
  )
}

export default Container