import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

export default function App() {

  const [data, setData] = useState({})

  const apiUrl = "http://localhost:3000/";

  const fetchData = async () => {
    const apiResponse = await fetch(apiUrl);
    const finalApiReponse = await apiResponse.json();
    setData(finalApiReponse);
  }

  useEffect(() => {
    fetchData();
  }, [])


  return (
    <div>Message:{data.msg}</div>
  )
}
