
export default function About() {

  return (
    <div className='bg-[#1ABC9C] min-h-screen flex flex-col justify-center text-center items-center pt-24'>

      <h2 className='text-white font-bold text-4xl  '>ABOUT COMPONENT</h2>

      <div className='flex items-center justify-center gap-4 py-4'>
        <div className='w-24 h-1 bg-white'></div>
        <span className='text-white text-xl'>★</span>
        <div className='w-24 h-1 bg-white'></div>
      </div>



      <div className='flex text-white gap-8 py-5 px-10 mx-auto text-base ms-24 me-24'>
        <p className='text-start'>
          Freelancer is a free bootstrap theme created by Route. The 
          download includes the complete source files including HTML,
          CSS, and JavaScript as well as optional SASS stylesheets for easy 
          customization.
        </p>
        <p className='text-start'>
          Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
        </p>
      </div>
    </div>
   
  )
}
