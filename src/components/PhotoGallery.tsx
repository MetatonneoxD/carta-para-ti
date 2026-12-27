import { useEffect, useRef, useState } from "react";
import { photos } from "../data/content";

export function PhotoGallery() {
  const [activeIndex,setActiveIndex] = useState<number|null>(null);
  const dialogRef = useRef<HTMLDialogElement|null>(null);
  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  useEffect(()=>{
    const dialog = dialogRef.current;
    if(!dialog || activeIndex === null) return;
    if(!dialog.open) dialog.showModal();
  },[activeIndex]);

  const close = ()=>{
    if(dialogRef.current?.open) dialogRef.current.close();
    setActiveIndex(null);
  };
  const move = (direction:number)=>{
    setActiveIndex((current)=>current===null?current:(current+direction+photos.length)%photos.length);
  };

  return <>
    <div className="photo-grid" role="group" aria-label="Galería de fotografías">
      {photos.map((photo,index)=><button type="button" className={`photo-tile photo-tile-${index+1}`} key={photo.src} data-reveal onClick={()=>setActiveIndex(index)} aria-label={`Ampliar fotografía ${index+1}`}>
        <span className="photo-tile-frame" aria-hidden="true"/>
        <img src={photo.src} alt={photo.alt} width="810" height="1080" loading="lazy" decoding="async"/>
        <span className="photo-tile-index" aria-hidden="true">{String(index+1).padStart(2,"0")}</span>
      </button>)}
    </div>
    <dialog ref={dialogRef} className="photo-lightbox" aria-label="Fotografía ampliada"
      onClick={(event)=>{if(event.target===dialogRef.current)close();}}
      onClose={()=>setActiveIndex(null)}
      onKeyDown={(event)=>{if(event.key==="ArrowRight")move(1);if(event.key==="ArrowLeft")move(-1);}}>
      <div className="lightbox-grid">
        <div className="lightbox-topline">
          <span>{activeIndex===null?"":`${String(activeIndex+1).padStart(2,"0")} / ${String(photos.length).padStart(2,"0")}`}</span>
          <button className="lightbox-close" type="button" onClick={close} aria-label="Cerrar fotografía">×</button>
        </div>
        {activePhoto&&<div className="lightbox-image-wrap">
          <button className="lightbox-arrow lightbox-prev" type="button" onClick={()=>move(-1)} aria-label="Fotografía anterior">‹</button>
          <img src={activePhoto.src} alt={activePhoto.alt}/>
          <button className="lightbox-arrow lightbox-next" type="button" onClick={()=>move(1)} aria-label="Fotografía siguiente">›</button>
        </div>}
        <div className="lightbox-bottomline" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/></div>
      </div>
    </dialog>
  </>;
}
