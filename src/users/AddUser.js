import React from 'react'

export default function AddUser() {
  return (
    <div className='container'>
        <div className='row'>
            <div className='col-md-6 offset-md-3 border roundend p-4 mt-2 shadow'>
                <h2 className='text-center m-4'>Register User</h2>
                <div className='mb-3'>
                    <label htmlFor='Name' className='form-label'>
                        Name
                    </label>
                    <input type="text"
                    className='form-control'
                    placeholder='Enter Your Name'
                    name='name'>
                    </input>
                </div>

                <div className='mb-3'>
                    <label htmlFor='Email' className='form-label'>
                        Email
                    </label>
                    <input type="text"
                    className='form-control'
                    placeholder='Enter Your Email'
                    name='name'>
                    </input>
                </div>

                <div className='mb-3'>
                    <label htmlFor='Password' className='form-label'>
                        Password
                    </label>
                    <input type="text"
                    className='form-control'
                    placeholder='Enter Your Password'
                    name='name'>
                    </input>
                </div>
            </div>

        </div>
    </div>
  )
}
