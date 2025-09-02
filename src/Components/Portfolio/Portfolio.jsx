import React, { useState } from 'react'
import pics from '../../assets/poert1.png'
import pic1 from '../../assets/port2.png'
import pic2 from '../../assets/port3.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';


export default function () {

  const [fullpic, setFullPic] = useState(null);


  function changePic(index) {
    setFullPic(index);
  }

  const List = [
    {
      ImageSrc: pics
    },
    {
      ImageSrc: pic1
    },
    {
      ImageSrc: pic2
    },
    {
      ImageSrc: pics
    },
    {
      ImageSrc: pic1
    },
    {
      ImageSrc: pic2
    }
  ]
  return (
    <div className='pt-30'>

      <h2 className='text-[#2C3E50] text-4xl font-bold text-center py-5' >PORTFOLIO COMPONENT</h2>

      <div className='flex items-center justify-center gap-4'>
        <div className="w-24 h-1 bg-[#2C3E50]"></div>
        <div className='text-3xl text-[#2C3E50]'>★</div>
        <div className='w-24 h-1 bg-[#2C3E50]'></div>
      </div>

      <div className='flex gap-12 px-[24px] justify-center flex-wrap m-10'>
        {List.map((item, index) => (
          <div key={index}
            className='w-1/4 rounded-[10px] overflow-hidden relative'>
            <img className='w-full h-full' src={item.ImageSrc} alt=""
            />
            <div
              className='bg-[#1abc9ce6] absolute w-full h-full z-10 inset-0 flex justify-center items-center opacity-0 hover:opacity-100 transition-all duration-500 
            '
              onClick={() => setFullPic(index)}
            >
              <FontAwesomeIcon icon={faPlus} className='text-white text-[84px]' />
            </div>
            {fullpic === index &&
              <div className='fixed w-full h-full inset-0 z-20 flex items-center justify-center bg-[#c2dbfe40]'
                onClick={() => setFullPic(null)}
              >
                <img className='w-[600px] h-[433px] m-auto' src={item.ImageSrc} alt=""
                />
              </div>
            }

          </div>

        ))}
      </div>


    </div>



  )
}
