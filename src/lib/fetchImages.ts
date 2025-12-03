import type {ImageResults} from '@/models/images'
import { ImagesSchemaWithPhotos } from '@/models/images'
import env from './env'

export default async function fetchImages(url: string): Promise<ImageResults | undefined>{
    try {
        const res = await fetch(url,{
            headers:{
                Authorization:env.PEXEL_API
            }
        })
        if(!res.ok) throw Error('Fetch Image error \n')
        const imagesResult: ImageResults = await res.json()
        const parsedData = ImagesSchemaWithPhotos.parse(imagesResult)

        if(parsedData.total_results === 0) return undefined

        return parsedData
    } catch (e) {
        if(e instanceof Error) console.log(e.stack)
    }
}