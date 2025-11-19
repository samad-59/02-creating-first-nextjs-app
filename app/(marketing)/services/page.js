import Image from "next/image";
import Link from "next/link";


export const metadata={
  title:"Services",
}

export default function Services()  {

  
  return (


    <>
   <h1>All Services </h1>

   <p><Link href='services/appDev'>App Development</Link></p>
   <p><Link href='/services/webDev'>Web Development</Link></p>
   <p><Link href='/services/design'>App/Web Design</Link></p>
   <p><Link href='/services/seo'>SEO</Link></p>
   
   
   
   


   </>
  );
}
