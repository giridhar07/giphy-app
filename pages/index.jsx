
import Footer  from '../components/footer'
import Head from "next/head";
import Link from 'next/link'
import Image from 'next/image'
import {useEffect, useState} from 'react'


export default function Home(initialData) {

  const [formInputs, setFormInputs] = useState({})
  const [searchResults, setSearchResults] = useState([])
  const [searchTerm, setSearchTerm] = useState('cats')

  useEffect(()=>{
    setSearchResults(initialData.catGiphys.data)
  }, [initialData])

  const handleInputs = (event) => {
    let {name, value} = event.target
    setFormInputs({ ...formInputs, [name]: value });
  }

   const search = async (event) => {
    event.preventDefault()
    let giphys = await fetch(`https://api.giphy.com/v1/gifs/search?q=${formInputs.searchTerm}&api_key=O4ndOxFur57fSq0I74sgjMs8Rq9IPVXh&limit=9`)
    giphys = await giphys.json()
    setSearchResults(giphys.data)
    setSearchTerm(formInputs.searchTerm)
  }

  return (
  <>
    <div className="container">
      <Head>
        <title>Giphy Search App</title>
        <meta name="description" content="Love giphys? We do too. Use our advanced giphy search to find the perfect giphy for any occation"></meta>
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="/styles.css" />
      </Head>

      <div className="logo-container">
        <Image
            src="/logo.jpeg"
            alt="logo"
            width="500"
            height="220"
        />
      </div>

       <form onSubmit={search}>
        <input name="searchTerm"  onChange={handleInputs} type="text" required/>
        <button>Search</button>
      </form>

      {/* <p><Link href="/search/dogs">View some dog giphys</Link></p> */}
      <h1>Search results for: {searchTerm}</h1>

      {/* <p>Share this search with others:
        
      <Link legacyBehavior 
            href="/garry's/[pid]"
            as={`/garry's/${searchTerm}`}>
              <a> 
                {`http://localhost:3000/garry's/${searchTerm}`}
              </a>
      </Link>
     
        </p> */}

      <div className="giphy-search-results-grid">
      {searchResults.map((each, index) => {
        return(
          <div key={index}>
            <h3>{each.title}</h3>
            <img src={each.images.original.url} alt={each.title}/>
          </div>
        )
      })}
      </div>
    </div>

    <Footer />
  </>
  );
}

export async function getServerSideProps() {
  let catGiphys = await fetch('https://api.giphy.com/v1/gifs/search?q=cats&api_key=O4ndOxFur57fSq0I74sgjMs8Rq9IPVXh&limit=10')
  catGiphys = await catGiphys.json()
  return {props: {catGiphys: catGiphys}}  
}
