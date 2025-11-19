
import Image from "next/image";
import Link from "next/link";
export default function appDev(){
    return(
        <>
        <h1>This is  App Page</h1>
        <Link href="/services">Services</Link>
          <Link href="/services/seo">SEO</Link>
            <Link href="/services/webDev">Web- Dev</Link>
              <Link href="/services/appDev">App</Link>
            
        

        </>
    );
}