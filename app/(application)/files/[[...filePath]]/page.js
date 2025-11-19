import Link from "next/link";

export const metadata={
  title:{
    absolute:'My Files',
  },     

};

export default async function filePath({params}) {
    const {filePath} = await params;
    return (
        <>
            <h1>FilePath <i> /{filePath?.join("/")}</i></h1>;
            <Link href="/">Home</Link>            
        </>
    );
}   