import Image from "next/image";
import Link from "next/link";

export const metadata={
  title:"Blogs",
}

export default async function Blogs({params})  {
    console.log(await params);
  return (
    <>
   <h1>ALl Blog Pages are Here</h1>

   <p><Link href="">Blog 1</Link></p>
   <p><Link href="">Blog 2</Link></p>
   <p><Link href="">Blog 3</Link></p>
   <Link href="/">Home</Link>
   </>
  );
}