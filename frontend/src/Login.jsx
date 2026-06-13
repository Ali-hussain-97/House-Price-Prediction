import { useState } from "react"
import axios from "axios"

function Login({

  setPage,
  setIsLoggedIn

}) {

  const [username, setUsername] =
    useState("")

  const [password, setPassword] =
    useState("")

  const handleLogin = async () => {

    try {
      const response = await axios.post(

        "http://127.0.0.1:5000/login",

        {

          username,
          password

        }

      )
    

      if (response.data.success) {

        alert("Login Successful")

        setIsLoggedIn(true)

      }

      else {

        alert(response.data.message)

      }

    }

    catch (error) {

      console.log(error)

    }
  }

  return (

    <div className="container">

      <h1 id="c">Login</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />
      
      <button onClick={handleLogin}>

        Login

      </button>

      <p>

        Don't have account?

        <span
          onClick={() => setPage("register")}
        >

          Register

        </span>

      </p>

    </div>
  )
}

export default Login