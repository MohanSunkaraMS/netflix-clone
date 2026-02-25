import React, { useState } from 'react'
import logo from "../../assets/logo.png"
import background_banner from "../../assets/background_banner.jpg"
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, signupUser } from '../../redux/slices/authSlice'
import netflix_spinner from "../../assets/netflix_spinner.gif"

const Login = () => {
  const dispatch = useDispatch()
  const { loading } = useSelector((state) => state.auth)

  const [signState, setsignState] = useState("Sign In")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const user_auth = async (event) => {
    event.preventDefault()
    if (signState === "Sign In") {
      dispatch(loginUser({ email, password }))
    } else {
      dispatch(signupUser({ name, email, password }))
    }
  }

  return (
    <div className="">
      {loading ? <div className='w-full h-[100%] flex justify-center itmes-center' >
        <img src={netflix_spinner} alt="" />
      </div> : <div
        className='py-[20px] px-[8%] sm:py-[15px] px-[5%] h-screen bg-gradient-to-b from-black/50 to-black/50'
        style={{ backgroundImage: `url(${background_banner})` }}
      >
        <img src={logo} alt="" className='w-[150px]' />

        <div className="w-full max-w-[450px] bg-black/75 rounded-[4px] p-[60px] m-auto">
          <h1 className='text-[32px] font-semibold mb-[28px]'>
            {signState}
          </h1>

          <form onSubmit={user_auth}>
            {signState === "Sign Up" && (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className='w-full h-[50px] bg-[#333] text-white text-[16px]
              my-[12px] font-semibold border-0 outline-none appearance-none  rounded-[4px] py-[16px] px-[25px]'
                placeholder='Your Name'
              />
            )}

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className='w-full h-[50px] bg-[#333] text-white text-[16px]
            my-[12px] font-semibold border-0 outline-none appearance-none rounded-[4px] py-[16px] px-[25px]'
              placeholder='Email'
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className='w-full h-[50px] bg-[#333] text-white text-[16px]
            my-[12px] font-semibold border-0 outline-none rounded-[4px] py-[16px] px-[25px]'
              placeholder='Password'
            />

            <button
              type="submit"
              className='w-full border-0 outline-0 p-[16px] bg-[#e50914]
            font-semibold text-white rounded-[4px]'
            >
              {signState}
            </button>

            <div className='flex items-center mt-4 justify-between text-[#b3b3b3] text-[13px]'>
              <div className="remember flex items-center gap-[10px]">
                <input type='checkbox' />
                <label>Remember Me</label>
              </div>
              <p>Need Help?</p>
            </div>
          </form>

          <div className='mt-[40px] text-[#737373]'>
            {signState === "Sign In" ? (
              <p>
                New to Netflix?
                <span
                  onClick={() => setsignState("Sign Up")}
                  className='ml-[6px] text-white cursor-pointer font-semibold'
                >
                  Sign Up Now
                </span>
              </p>
            ) : (
              <p>
                Already have an account?
                <span
                  onClick={() => setsignState("Sign In")}
                  className='ml-[6px] text-white cursor-pointer font-semibold'
                >
                  Sign In Now
                </span>
              </p>
            )}
          </div>
        </div>
      </div>}
    </div>

  )
}

export default Login
