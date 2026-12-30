"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import { getPostedPictures, type PostedPicture } from "@/lib/office-system";

function usePostedPictures() {
  const [pictures, setPictures] = useState<PostedPicture[]>([]);

  useEffect(() => {
    let live = true;
    getPostedPictures().then((found) => {
      if (live) setPictures(found);
    });
    return () => {
      live = false;
    };
  }, []);

  return pictures;
}

/** Pictures staff posted from the office system. The rest of the gallery shows without them. */
export function PostedPictures() {
  const pictures = usePostedPictures();

  if (!pictures.length) return null;

  return (
    <div className="gallery-grid gallery-posted">
      {pictures.map((item) => (
        <div key={item.id}>
          <article className={`gallery-card gallery-card-${item.orientation}`}>
            <div className="gallery-image-wrap">
              <Image
                src={item.image}
                alt={item.title}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
              />
            </div>
            <div className="gallery-card-caption">
              <span>
                <Camera size={14} />
                {item.category}
              </span>
              <h3>{item.title}</h3>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}

export function GalleryCount({ builtIn }: { builtIn: number }) {
  return <>{builtIn + usePostedPictures().length}</>;
}
