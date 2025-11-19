// export const metadata = {
//   title: {
//     templete:"%s | Icreativez Technology",
//     default:"Icreativez Technology",
//   },
// };




export const metadata={

 
  title:{
    template:"%s | Icreativez Technology",
    default:"Icreativez Technology",
  },   
  
  description:"This is the description of Icreativez Technology",
  
   
} 

export default function RootLayout({ children }) {
  return (
    <html lang="en">
    
           
       <body>

       
        {children}
       
         </body>
      
    
    </html>
  );
}
