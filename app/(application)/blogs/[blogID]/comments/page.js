import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function comments({params })  {
 
  const paramsObj= await params;
  const {blogID} = paramsObj;
 
  console.log(blogID);
    return(
        <>
            <h1>All Comments on <b>{blogID}</b></h1>
            <Link href="/">Home</Link>
        </> 
    );  

}