import { useEffect } from 'react';
import './Card.css'

function Card({data, setPage}) {


    useEffect(() => {

        const observer= new IntersectionObserver((param) => {

            if(param[0].isIntersecting){

                observer.unobserve(lastImage);
                setPage((prev) => prev+1);


            }

    })



        const lastImage = document.querySelector(".image:last-child")

        if(!lastImage){
            return;
        }else{
            observer.observe(lastImage)
        }

    }, [data])


    return <>
    <div className='container'>


    {data.map((item, index) => {
        return  <div className='image' key={index}><img src={item.download_url} alt="" /></div> 
    })}

    </div>
    
    </>
  }
  
  export default Card;

  ///first craete a observer to keep eye on last element then access last element and observe it observer.observe(lastImage) and when it 
  // start intersecting the screen we unobserve it and update page so call more elements and then data upadte and we again start observe new last element