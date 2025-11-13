import { useEffect } from 'react';
import './Home.css'
import { useState } from 'react';
import Card from './Card';

function Home() {

  const [data, setData] = useState([])
  const[page, setPage] = useState(1);


  useEffect(() => {

    async function fubnc(){

      try {
        fetch(`https://picsum.photos/v2/list?page=${page}&limit=3`)
        .then((data) => data.json())
        .then((arr) => setData((prev) => [...prev, ...arr]))
      
        
      } catch (error) {

        console.log(error)
        
      }

    }

    fubnc();

}, [page])

    return <>

    <Card data = {data} setPage = {setPage}/>

    
    </>
  }
  
  export default Home;

  //when we reach to the last image of current page we call useeffect to fetch the details of 
  //next page and store them in data state as well using spread opertaor   [...new images, data]; so page rerender show all 6 images 