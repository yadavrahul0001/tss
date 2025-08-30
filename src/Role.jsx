
import React, { use } from 'react'
import "./role.css"
import { useRef } from 'react'
import { useEffect } from 'react'


const Role = ({ Details, showCanvas }) => {
  const roleBox = useRef(null)
  const roleName = Details

  // useEffect(() => {
  //   if (roleBox.current) {
  //     if (showCanvas) {
  //       roleBox.current.style.color = "#F02A28"
  //     } else {
  //       roleBox.current.style.color = "black";
  //     }
  //   }
  // }, [showCanvas]);



  return (
    <div className="roleBox" ref={roleBox} >{roleName}</div>

  )
}

export default Role