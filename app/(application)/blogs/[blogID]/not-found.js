"use client"

import { usePathname } from "next/navigation";


export default function BlogNotFound({}){
  // console.log(params); 
  const a= usePathname();

  // const a = await params;

   console.log(a)
  return( 
  <>
  <h1>Blog  not-found!</h1>
  <p>Could Not Found The Page You are Looking For.</p>


  </>

  )
}