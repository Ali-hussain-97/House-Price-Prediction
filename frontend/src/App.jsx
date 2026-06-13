// import { useState } from "react"

// import Login from "./Login"
// import Register from "./Register"
// import Home from "./Home"

// function App() {

//   const [page, setPage] = useState("login")

//   const [isLoggedIn, setIsLoggedIn] =
//     useState(false)

//   // If User Logged In
//   if (isLoggedIn) {

//     return (

//       <Home
//         setIsLoggedIn={setIsLoggedIn}
//       />

//     )

//   }

//   return (

//     <div>

//       {

//         page === "login"

//         ?

//         <Login
//           setPage={setPage}
//           setIsLoggedIn={setIsLoggedIn}
//         />

//         :

//         <Register
//           setPage={setPage}
//         />

//       }

//     </div>
//   )
// }

// export default App
import { useState } from "react"

import Login from "./Login"
import Register from "./Register"
import Home from "./Home"

import "./App.css"

function App() {

  const [page, setPage] = useState("login")

  const [isLoggedIn, setIsLoggedIn] =
    useState(false)

  return (

    <div className="container">

      {/* Background Video */}
      <video autoPlay loop muted className="bg-video">
        <source src="/bgvideo.mp4" type="video/mp4" />
      </video>

      {/* All Pages Content */}
      <div className="content">

        {

          isLoggedIn

          ?

          <Home
            setIsLoggedIn={setIsLoggedIn}
          />

          :

          page === "login"

          ?

          <Login
            setPage={setPage}
            setIsLoggedIn={setIsLoggedIn}
          />

          :

          <Register
            setPage={setPage}
          />

        }

      </div>

    </div>

  )
}

export default App