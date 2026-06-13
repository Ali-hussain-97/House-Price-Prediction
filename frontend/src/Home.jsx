import { useState } from "react"

import axios from "axios"

import Result from "./Result"

function Home({ setIsLoggedIn }) {

  const [area, setArea] = useState("")
  const [bedrooms, setBedrooms] =
    useState("")
  const [bathrooms, setBathrooms] =
    useState("")

  const [price, setPrice] = useState("")
  const [aiMessage, setAiMessage] =
    useState("")

  const [showResult, setShowResult] =
    useState(false)

  // Predict Function
  const predictPrice = async () => {

    const houseData = {

      area,
      bedrooms,
      bathrooms

    }

    try {

      const response = await axios.post(

        "http://127.0.0.1:5000/predict",

        houseData

      )

      setPrice(response.data.predicted_price)

      setAiMessage(response.data.ai_response)

      setShowResult(true)

    }

    catch (error) {

      console.log(error)

    }
  }

  // Show Result Page
  if (showResult) {

    return (

      <Result

        area={area}

        bedrooms={bedrooms}

        bathrooms={bathrooms}

        price={price}

        aiMessage={aiMessage}

        setShowResult={setShowResult}

        setIsLoggedIn={setIsLoggedIn}

      />

    )

  }

  return (

    <div className="container">

      <h1>

        House Price Prediction

      </h1>

      <input
        type="number"
        placeholder="Area"
        value={area}
        onChange={(e) =>
          setArea(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Bedrooms"
        value={bedrooms}
        onChange={(e) =>
          setBedrooms(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Bathrooms"
        value={bathrooms}
        onChange={(e) =>
          setBathrooms(e.target.value)
        }
      />

      <button onClick={predictPrice}>

        Predict Price

      </button>

    </div>
  )
}

export default Home