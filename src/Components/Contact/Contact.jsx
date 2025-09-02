import React, { useState } from 'react'

export default function Contact() {
  const [formValues, setFormValues] = useState({
    userName: '',
    userAge: '',
    Email: '',
    Password: '',

  });
  const handleChange = (e) => {
    setFormValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const changeInput = (field) => {
    setFocus(field);
  };

  return (
    <div className='px-4 pb-2 pt-30 ' >

      <h2 className='text-center text-[#2C3E50] font-bold text-4xl '>CONTACT SECTION</h2>

      <div className='flex items-center justify-center gap-4 mb-8'>
        <div className='w-20 h-1 bg-[#2C3E50]'></div>
        <span className='text-[#2C3E50] text-xl'>★</span>
        <div className='w-20 h-1 bg-[#2C3E50]'></div>
      </div>

      <div className='flex flex-col items-center justify-center '>

        <form className='flex flex-col w-1/2 mx-auto gap-8  py-7 ' >

          <div className="relative">
            {formValues.username && (
              <label htmlFor="userName" className='absolute -top-6 left-0 text-[#1ABC9C] text-sm'>
                userName
              </label>
            )}

            <input
              onFocus={() => changeInput("username")}
              className=" p-3 shadow-lg shadow-gray-100 rounded focus:outline-transparent"
              type="text" placeholder='userName' id="userName"
              name='username'
              value={formValues.username}
              onChange={handleChange}
            />
          </div>


          <div className='relative'>

            {formValues.userAge && (
              <label htmlFor="userName" className='absolute -top-6 left-0 text-[#1ABC9C] text-sm'>
                userAge
              </label>
            )}
            
            <input
              onFocus={() => changeInput("userAge")}
              className=" p-3 shadow-lg shadow-gray-100 rounded focus:outline-transparent"
              type="number" placeholder='userAge' id="userAge"
              name='userAge'
              value={formValues.userAge}
              onChange={handleChange}
            />

          </div>

         <div className="relative">
          
          {formValues.Email && (
              <label htmlFor="Email" className='absolute -top-6 left-0 text-[#1ABC9C] text-sm'>
                userEmail
              </label>
            )}

          <input
            onFocus={() => changeInput("Email")}
            className=" p-3 shadow-lg shadow-gray-100 rounded focus:outline-transparent"
            type="email" placeholder='userEmail' id="userEmail"
            name='Email'
            value={formValues.Email}
              onChange={handleChange}
             />

        </div>

          
          <div className="relative">

            {formValues.Password && (
              <label htmlFor="Password" className='absolute -top-6 left-0 text-[#1ABC9C] text-sm'>
                userPassword
              </label>
            )}

           
           <input
            onFocus={() => changeInput("Password")}
            className=" p-3 shadow-lg shadow-gray-100 rounded focus:outline-transparent"
            type="password" placeholder='userPassword' id="userPassword"
            name='Password'
            value={formValues.Password}
             onChange={handleChange}/>
          </div>
          


          <button type='submit'
            className='bg-[#1ABC9C] text-white py-4 px-3 rounded-xl my-3 w-fit'>
            Send Message</button>
        </form>



      </div>

    </div>

  )
}
