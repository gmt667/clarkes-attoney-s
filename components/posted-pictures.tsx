"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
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
              {item.description ? <p>{item.description}</p> : null}
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}

type HomeCard = {
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  aspect: string;
};

/** The home page cards. Each newly posted picture takes the place of the oldest card. */
export function HomeCommemorations({ builtIn }: { builtIn: HomeCard[] }) {
  const posted = usePostedPictures().map((p) => ({
    key: `posted-${p.id}`,
    title: p.title,
    subtitle: p.description ?? "",
    image: p.image,
    tag: p.category,
    aspect: p.orientation,
  }));
  const cards = [...posted, ...builtIn.map((c) => ({ ...c, key: c.image }))].slice(0, builtIn.length);

  return (
    <div className="home-commemoration-grid">
      {cards.map((item) => (
        <article key={item.key} className={`commemoration-card commemoration-card-${item.aspect}`}>
          <div className="commemoration-image-wrap">
            <Image
              src={item.image}
              alt={item.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 33vw"
              className="commemoration-img"
            />
            <div className="commemoration-overlay" />
            <span className="commemoration-tag">{item.tag}</span>
          </div>
          <div className="commemoration-details">
            <h3>{item.title}</h3>
            <p>{item.subtitle}</p>
            <Link href="/gallery" className="commemoration-view-link">
              <span>View in archive</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function GalleryCount({ builtIn }: { builtIn: number }) {
  return <>{builtIn + usePostedPictures().length}</>;
}
