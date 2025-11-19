import Image from "next/image";
import Link from "next/link";



export const metadata={
  title:"About",
}

export default function About()  {

  
  return (
    <>
   <h1>Welcome My About Page </h1>

   <Link href="/">Home</Link>
   </>
  );
}
