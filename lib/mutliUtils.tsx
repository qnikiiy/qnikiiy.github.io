import path from "path";
import fs, { readFile } from "fs";
import { imageSize } from "image-size";
import { number } from "motion";
import { imageSizeFromFile } from "image-size/fromFile";

export interface imageInfo {
  filepathinfo: string;
  mtime: number;
  heightinfo: number;
}

const galleryCache = new Map()


export async function loadGallery(cols: number) {
  if (galleryCache.has(cols)) return galleryCache.get(cols);

  const galleryPath = path.join(process.cwd(), "/public/gallery");
  const validExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

  const files = fs.readdirSync(galleryPath)

  const allImages : imageInfo[]=[]
for (const file of files){


    const ext = path.extname(file).toLowerCase();
    if (!validExtensions.includes(ext)) return null;
   

    try{
        const filePath = path.join(galleryPath, file);
        const stats = fs.statSync(filePath);
        if (stats.size === 0 || !stats.isFile()) {
          console.error(`Skipping ${file}: File is 0 bytes.`);
          continue
        }
        
        const buffer= await fs.promises.readFile(filePath)
        const dimensions = imageSize(buffer)

        allImages.push ({
          filepathinfo: file,
          mtime: stats.mtime.getTime(),
          heightinfo: dimensions.height,
          
        });

    }catch(err){
        console.error(`Error reading ${file}:`);
        console.error(err);
    
    }
    
  }

    
    const images= allImages
    .filter((img): img is imageInfo => img!==null)
    .sort((a,b) =>b.mtime-a.mtime)
    console.log(images.length)
    

  const out: imageInfo[][] = [];

  for (let i=0;i<cols;i++){
    out[i]=[]

    for(let j=i;j<images.length;j+=cols){
      out[i].push(images[j])
    }
  }
  

  galleryCache.set(cols,out)
  return out;
}
