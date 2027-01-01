import React from 'react'
import { Link } from 'react-router-dom'

const Notfound = () => {
  return (
    <div className='page page--narrow' style={{textAlign:"center"}}>
      <p className='eyebrow'>Error 404</p>
      <h1 className='display' style={{marginTop:10}}>Farmer, abeg where you dey go?? This field no dey our map</h1>
      <p className='lede' style={{margin:"14px auto 0"}}>
        That page is not part of FarmCast.
      </p>
      <div className='row' style={{justifyContent:"center",marginTop:24}}>
        <Link to={"/"} className='btn btn-ink'>Back home</Link>
        <Link to={"/dashboard"} className='btn btn-line'>Dashboard</Link>
      </div>
    </div>
  )
}

export default Notfound
