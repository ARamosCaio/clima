import { useState } from 'react'
import './App.css'
import Clima from './Clima'

function App() {
  
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  async function buscarClima() {
    setIsLoading(true)
    setWeather(null)

    try {
      const response = await fetch (
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'6fa075125c2a4a329ff707c1f429ddf0'}&units=metric&lang=pt`
      )
      
      const data = await response.json()
      console.log(data)

      if (data.cod === 200) {
        setWeather({
          name: data.name,
          temperatura: data.main.temp,
          description: data.weather[0].description,
          icon: `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`,
        })
      } else {
        setWeather(null)
      }
    } catch (erro) {
      console.error("Erro ao buscar clima: ", erro)
      setWeather(null)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div 
      className='flex flex-col gap-4 h-screen p-10 bg-cover bg-no-repeat bg-center'
      style={{ backgroundImage: "url('/image.png')"}}
    >
      <div className='bg-white rounded-lg p-6 shadow-lg max-w-md mx-auto'>
        <h1 className='text-3xl font-bold text-center text-sky-600'>
          Previsão do Tempo
        </h1>

        <hr className='h-px my-3 bg-gray-300 border-0'/>

        <div className='min-h-20 flex flex-col gap-4 items-center'>
          <input
            type='text'
            placeholder='Digite o nome da cidade'
            className='border p-2 text-center rounded w-full focus:outline-none focus:ring-2 
            focus:ring-sky-400'
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button 
          onClick={buscarClima}
          className='bg-gradient-to-r from-teal-500 to-sky-500 p-2 rounded-lg
          shadow-md text-white font-semibold w-full hover:opacity-90 transition'>
            Buscar Clima
          </button>

          {isLoading ? (
            <div className='flex flex-col items-center justify-center mt-6'>
              <div className='w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full 
              animate-spin'></div>
              <p className='mt-2 text-sky-600 font-medium'>Carregando...</p>
            </div>
          ) : weather ? (
            <Clima clima={weather} />
          ) : null}

        </div>
        
      </div>
    </div>
  )
}

export default App
