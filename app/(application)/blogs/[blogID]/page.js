import { notFound } from "next/navigation";

export async function generateMetadata({params}) {
    const {blogID} = await params;
    return {
        title: `Blog Page ${blogID}`,
    };
}

async function blogID({params}){
    // console.log(await params);
    const {blogID} = await params;
    if(!/^\d+$/.test(blogID)){
        notFound();     
    }
    return(
        <>
            <h1>Blog 1{blogID}</h1>;
        </>
    );
}

export default blogID;