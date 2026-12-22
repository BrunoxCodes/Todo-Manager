import { useEffect, useState } from "react";

interface quoteProps{
    id: number,
    quote: string,
    author: string
}

export default function useQuotes() {
    const[quote,setQuote] = useState<quoteProps | null>(null);

    useEffect(()=>{
        const getQuote = async() => {
            try{
                const res = await fetch("https://dummyjson.com/quotes/random");
                const data: quoteProps = await res.json();

                if(!res.ok){
                    throw new Error("Quote not found")
                }
                setQuote(data)
            }catch(error){
                console.error(error);
            }
        }

        getQuote()
    },[])

    return { quote }
};