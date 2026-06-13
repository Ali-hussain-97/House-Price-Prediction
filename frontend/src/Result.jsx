import { useState, useEffect } from "react"

import {

  FaHome,
  FaBed,
  FaBath,
  FaRupeeSign

} from "react-icons/fa"

import img1 from "./assets/photo1.jpg"
import img2 from "./assets/photo2.jpg"
import img3 from "./assets/photo3.jpg"

function Result({

  area,
  bedrooms,
  bathrooms,
  price,
  aiMessage,
  setShowResult,
  setIsLoggedIn

}) {

  const images = [img1, img2, img3]

  const [currentImage, setCurrentImage] =
    useState(0)

  // Auto Slider
  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentImage((prev) =>

        prev === images.length - 1

        ? 0

        : prev + 1

      )

    }, 3000)

    return () => clearInterval(interval)

  }, [])

  // Logout
  const handleLogout = () => {

    setIsLoggedIn(false)

  }

  return (
    <div>
        <div class="a">

  <h1>AI-Based House Price Prediction</h1>

</div>

    <div className="result-page">

      {/* <div className="top-bar">

        <h1>

          Welcome To Your Dream Home

        </h1>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >

          Logout

        </button>

      </div> */}
      

      {/* Image Slider */}

      <div className="slider">

        <img
          src={images[currentImage]}
          alt="Interior"
        />

      </div>

      {/* House Details */}

      <div className="details-card">

        <h2>

          Predicted House Details

        </h2>

        <p>

          <FaHome />

          Area:
          {area} sq ft

        </p>

        <p>

          <FaBed />

          Bedrooms:
          {bedrooms}

        </p>

        <p>

          <FaBath />

          Bathrooms:
          {bathrooms}

        </p>

        <h3>

          <FaRupeeSign />

          Predicted Price:
          ₹ {price}

        </h3>

        <div className="ai-box">

          <h3>

            AI Explanation

          </h3>

          <p>

            {aiMessage}

          </p>

        </div>

        {/* <button
          onClick={() => setShowResult(false)}
        >

          Back

        </button> */}

        <div className="button-group">

  <button
    onClick={() => setShowResult(false)}
  >

    Back

  </button>

  <button
    className="logout-btn"
    onClick={handleLogout}
  >

    Logout

  </button>

</div>


      </div>

    </div>
    </div>
  )
}

export default Result