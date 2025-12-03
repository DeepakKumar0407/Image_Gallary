import Gallery from "@/app/components/Gallery";

type Props ={
    params:{
        myParams:(string| undefined)[]
    }
}

export function generateMetadeta({params:{ myParams }}: Props){
    const topic = myParams?.[0]?? 'curated'
    const page = myParams?.[1]?? '1'
    return{
        title:`Results for ${topic}- Page${page}`
    }
}

export default async function SearchResults({params}: Props){
    const {myParams} = await params
    const topic = myParams?.[0]?? 'curated'
    const page = myParams?.[1]?? '1'
    return <Gallery topic={topic} page={page}/>
}