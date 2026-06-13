import { useState } from "react"
import axios from "axios"

function Register({ setPage }) {

  const [username, setUsername] =
    useState("")

  const [password, setPassword] =
    useState("")

  const handleRegister = async () => {

    try {

      const response = await axios.post(

        "http://127.0.0.1:5000/register",

        {

          username,
          password

        }

      )

      alert(response.data.message)

      setPage("login")

    }

    catch (error) {

      console.log(error)

    }
  }

  return (

    <div className="container">

      <h1>Register</h1>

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

      <button onClick={handleRegister}>

        Register

      </button>

      <p>

        Already have account?

        <span
          onClick={() => setPage("login")}
        >

          Login

        </span>

      </p>

    </div>
  )
}

export default Register