import Image from "next/image";
import Link from "next/link";



export default async function commentID({params})  {

    const paramsObj= await params;
    const {blogID , commentID}= paramsObj;
    
 

  console.log(paramsObj);

      if (blogID=="test"){
      notFound();
  }
    return (                                        
        <>
            <h1>Comment No <i>{commentID}</i> on Page <b>{blogID}</b></h1>
            <Link href="/comments">Comments</Link>
        </>
    );
}