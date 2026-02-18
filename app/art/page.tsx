
import Breadcrumb from "@/components/common/breadcrumb";
import NavDrawer from "@/components/common/navdrawer";
import { imageInfo, loadGallery } from "@/lib/mutliUtils";
import Image from "next/image";
import { Suspense } from "react";

// export default function Gallery() {
//   return (
//     <NavDrawer pageTitle={<Breadcrumb />}>
//       <main className="h-full w-full">
//         <Suspense fallback={<p>Loading images...</p>}>
//           <GalleryGrid />
//         </Suspense>
//       </main>
//     </NavDrawer>
//   );
// }

export default async function Gallery() {
  const columnslg = (await loadGallery(3)) || [];
  const columnssm = (await loadGallery(2)) || [];
  let mDate=""
  
  //  columns-3xs gap-8 max-w-full

  return (
    <NavDrawer pageTitle={<Breadcrumb />}>
      <main className="w-full h-full ">
        {/* For pc */}
        <div className="hidden md:flex flex-row  gap-4 max-w-full items-start justify-center">
          {columnslg.map((column: imageInfo[],index:any) => {
            return (
              <div className="flex flex-col flex-1 min-w-0  " key={index}>
                {column.map((img) => {
                  return (
                    <div className="flex flex-col " key={img.filepathinfo}>
                      <Image
                        src={`/gallery/${img.filepathinfo}`}
                        alt="previous art"
                        width={800}
                        height={1000}
                        className="w-full h-auto rounded transition duration-200 scale-98 hover:scale-100"
                      />
                      <p className="text-right align-text-top text-xs mb-2 opacity-50 text-accent-content">
                        {new Date(img.mtime).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  );
                })}
              </div> 
            );
          })}
        </div>
        {/* For mobile */}
        <div className="md:hidden flex flex-row gap-4 max-w-full items-start justify-center">
          {columnssm.map((column: imageInfo[]) => {
            console.log(column.length);
            return (
              <div className="flex flex-col flex-1 min-w-0  ">
                {column.map((img) => {
                  return (
                    <Image
                      key={img.filepathinfo}
                      src={`/gallery/${img.filepathinfo}`}
                      alt="previous art"
                      width={800}
                      // Use your synchronous height util here:
                      height={1000}
                      className="w-full h-auto rounded mb-4 grid-item"
                    />
                  );
                })}
              </div> // 2. Fixed your closing div (it was <div/> instead of </div>)
            );
          })}
        </div>
      </main>
    </NavDrawer>
  );
}
