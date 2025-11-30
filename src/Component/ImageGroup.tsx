import React from 'react'

function ImageGroup() {
  return (

    <div className="relative w-[95px] h-[76px] overflow-hidden">
    <div className="absolute border-[1px] border-black w-[38px] h-[38px] rounded-full overflow-hidden top-0 left-0 transform translate-x-[4px] translate-y-[4px] z-20">
        <img src="https://images.pexels.com/photos/27867019/pexels-photo-27867019.jpeg?cs=srgb&dl=pexels-stevedoessteve-27867019.jpg&fm=jp" alt="Sunset" className="object-cover w-full h-full scale-[1.3] " />
    </div>

    <div className="absolute border-[1px] border-black w-[38px] h-[38px] rounded-full overflow-hidden top-0 right-0 transform -translate-x-[4px] translate-y-[4px] z-10">
        <img src="https://images.pexels.com/photos/27867019/pexels-photo-27867019.jpeg?cs=srgb&dl=pexels-stevedoessteve-27867019.jpg&fm=jp" alt="Mountain Lake" className="object-cover w-full h-full scale-[1.3] " />
    </div>
    <div className="absolute border-[1px] border-black w-[38px] h-[38px] rounded-full overflow-hidden top-0 left-0 transform translate-x-[4px] translate-y-[32px] z-10">
        <img src="https://images.pexels.com/photos/27867019/pexels-photo-27867019.jpeg?cs=srgb&dl=pexels-stevedoessteve-27867019.jpg&fm=jp" alt="Sunset" className="object-cover w-full h-full scale-[1.3] " />
    </div>

    <div className="absolute border-[1px] border-black w-[38px] h-[38px] rounded-full overflow-hidden top-0 right-0 transform -translate-x-[4px] translate-y-[32px] z-0">
        <img src="https://images.pexels.com/photos/27867019/pexels-photo-27867019.jpeg?cs=srgb&dl=pexels-stevedoessteve-27867019.jpg&fm=jp" alt="Mountain Lake" className="object-cover w-full h-full scale-[1.3] " />
    </div>
</div>

  )
}

export default ImageGroup