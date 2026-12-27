import { useState } from "react";
import { content,photos } from "../data/content";

export function PostcardButton() {
  const [saving,setSaving]=useState(false);
  const savePostcard=async()=>{
    if(saving)return;
    setSaving(true);
    try{
      await document.fonts.ready;
      const image=new Image();
      image.src=photos[2].src;
      await image.decode();
      const canvas=document.createElement("canvas");
      canvas.width=1200;canvas.height=1500;
      const ctx=canvas.getContext("2d");
      if(!ctx)throw new Error("Canvas no disponible");
      const background=ctx.createLinearGradient(0,0,1200,1500);
      background.addColorStop(0,"#131311");background.addColorStop(.55,"#332928");background.addColorStop(1,"#64292f");
      ctx.fillStyle=background;ctx.fillRect(0,0,1200,1500);
      const scale=Math.max(1200/image.width,820/image.height);
      const cropWidth=1200/scale,cropHeight=820/scale;
      ctx.save();ctx.globalAlpha=.86;
      ctx.drawImage(image,(image.width-cropWidth)/2,(image.height-cropHeight)/2,cropWidth,cropHeight,0,0,1200,820);
      ctx.restore();
      const veil=ctx.createLinearGradient(0,500,0,1080);
      veil.addColorStop(0,"rgba(19,19,17,0)");veil.addColorStop(1,"rgba(19,19,17,.96)");
      ctx.fillStyle=veil;ctx.fillRect(0,430,1200,650);
      ctx.strokeStyle="rgba(227,231,215,.55)";ctx.lineWidth=2;ctx.strokeRect(34,34,1132,1432);
      ctx.strokeStyle="rgba(191,138,108,.65)";ctx.strokeRect(48,48,1104,1404);
      ctx.textAlign="center";ctx.fillStyle="#e3e7d7";ctx.font="500 92px 'Bodoni Moda', Georgia, serif";
      ctx.fillText(content.closingTitle,600,1110);
      ctx.fillStyle="#d6a98a";ctx.font="500 52px 'Bodoni Moda', Georgia, serif";ctx.fillText(content.year,600,1190);
      ctx.fillStyle="rgba(242,233,220,.9)";ctx.font="400 25px 'DM Sans', sans-serif";ctx.fillText(content.closingNote,600,1290,980);
      const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(v=>v?resolve(v):reject(new Error("No se pudo guardar la imagen")),"image/png"));
      const url=URL.createObjectURL(blob);const link=document.createElement("a");
      link.href=url;link.download="feliz-ano-nuevo-2027.png";link.click();URL.revokeObjectURL(url);
    }catch(error){console.error("No se pudo generar la postal:",error);}
    finally{setSaving(false);}
  };
  return <button className="postcard-button" type="button" onClick={savePostcard} disabled={saving}>{saving?"Guardando…":"Guardar recuerdo"}<span aria-hidden="true">↗</span></button>;
}
