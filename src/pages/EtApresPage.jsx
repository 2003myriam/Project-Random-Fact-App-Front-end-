import React, { useEffect, useState } from 'react'
 import './Book.css'

function EtApresPage() {
 const [data, setDatas] = useState(""); 
const findcitation=async()=>{
        try{
         const result= await fetch(`http://localhost:5001/citations/findallcitation/6a05c22ecc86e74f27e69f44/random`)      
         const Data= await result.json() /* convertie  le body en json pour pour pouvoir acceder  */
         setDatas(Data.data)  /* Data:la réponse complète du backend recupere dans la ligne precedente  et data: ce qui est ecrit dans ma rpns backend  */
        }
        catch(err){
          console.error("erreur",err)
        }
      }
       
  return (
    <div className="book-page">
      <div className="book-header">
        <span className="book-tag">Guillaume Musso</span>
        <h1 className="book-title">Et Après…</h1>
      </div>

      <button className="citation-btn" onClick={findcitation}>
        Obtenir une citation
      </button>
      <p className='citation-block'>{data}</p>
    </div>
  )


}
export default EtApresPage
