import React, { useEffect } from 'react'
import { useState } from 'react'
import Loading from '../components/Loading'
import { useParams } from 'react-router-dom'

const CountryDetails = () => {
  const { name } = useParams()
  const [countryData, setCountryData] = useState({})
      const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}?fields=name,flags,population,region,capital`)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            setCountryData(data[0])}).finally(() => setIsLoading(false)).finally(() => setIsLoading(false))
  }, [name])
  
  if(isLoading){
    return <Loading />
  }

  return (
  <div className='p-4'>
    
    <div className='bg-white shadow-lg rounded-xl p-6 w-[400px]'>
      
      <h2 className='text-3xl font-bold text-center mb-4'>
        {countryData?.name?.common}
      </h2>

      <img
        className='w-full h-52 object-cover rounded-lg'
        src={countryData?.flags?.svg}
        alt=""
      />

      <div className='mt-4 space-y-2 text-lg'>
        <p><b>Capital:</b> {countryData?.capital?.[0]}</p>
        <p><b>Region:</b> {countryData?.region}</p>
        <p><b>Population:</b> {countryData?.population}</p>
      </div>

    </div>

  </div>
)}

export default CountryDetails