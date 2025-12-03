import fetchImages from "@/lib/fetchImages";
import type { ImageResults } from "@/models/images";
import ImageContainer from "./ImgContainer";
import addBlurredDataUrls from '@/lib/getBase64'
import getPreviosNextPages from "@/lib/getPrvNextPage";
import Footer from "./Footer";

type Props={
  topic?: string|undefined
  page?: string|undefined
}

export default async function Gallery({topic = 'curated', page}: Props) {
    let url
    if(topic == 'curated' && page){
      url = `https://api.pexels.com/v1/curated?page=${page}`
    }
    else if(topic === 'curated'){
      url = 'https://api.pexels.com/v1/curated' 
    }
    else if(!page){
      url = `https://api.pexels.com/v1/search?query=${topic}`
    }
    else{
      url = `https://api.pexels.com/v1/search?query=${topic}&page=${page}`
    }

    const images: ImageResults|undefined = await fetchImages(url)
    if(!images || images.per_page === 0) return <h2 className="m-4 text-2x1 font-bold">No Images Found</h2>
    const photosWithBlur = await addBlurredDataUrls(images)
    const {prevPage, nextPage} = getPreviosNextPages(images)
    const footerProps = {topic,page,prevPage,nextPage}
  return (
    <>
    <section className="px-1 my-3 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] auto-rows-[10px]">

      {photosWithBlur.map(photo =>(
          <ImageContainer photo={photo} key={photo.id}/>
      ))}
        
    </section>
    <Footer {...footerProps}/>
    </>
  )
}