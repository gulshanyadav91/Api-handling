import { useState , useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(()=>{
    axios.get("/api/jokes")
    .then((response)=>{
      setJokes(response.data)
    })
    .catch((err)=>{
      console.log(err);
    })
  },[])


  return (
    <>
    <h1 className="text-3xl font-bold underline">
      This is jokes app
      <h1>JOKES : {jokes.length} </h1>
    </h1>

    {
      jokes.map((joke)=>(
        <div key = {joke.id}>
          <h2>{joke.title}</h2>
          <p>{joke.punchline}</p>

        </div>
      ))
    }

    </>
  )
}

export default App
