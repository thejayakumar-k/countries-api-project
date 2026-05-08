import React, { useEffect, useState } from 'react'
import Loading from '../components/Loading'
import { Link } from 'react-router-dom'

const CountryList = () => {

    const [countryData, setCountryData] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetch('https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital')
        .then(res => res.json())
        .then(data => {
            console.log(data)
            setCountryData(data)}).finally(() => setIsLoading(false))
    }, [])

    if(isLoading){
        return <Loading />
    }

  return (
    <>
        <h1 className='text-3xl font-bold mb-4 text-center mt-3'>Countries</h1>
        <div className='card-container grid grid-cols-4 gap-6 p-4'>

        {countryData.map((country)=>{
            return(
            <Link key={country.name.common} to={`/country/${country.name.common}`} className='p-4 border rounded-lg shadow-md'>
            <img className='w-full h-32 object-contain' src={country.flags.png} alt="" />
            <h2 className='text-center mt-3'>{country.name.common}</h2>
        </Link>
            )
        })}

        {/* <div className='p-4 border rounded-lg shadow-md'>
            <img className='w-full h-32 object-contain' src="https://flagcdn.com/gs.svg" alt="" />
            <h2>South Georigia</h2>
        </div> */}
        </div>
    </>
  )
}

export default CountryList