import type { CSSProperties } from "react";

export function GridSeal({ className = "" }: { className?: string }) {
  return <span className={`grid-seal ${className}`} aria-hidden="true">{Array.from({length:9},(_,i)=><i key={i}/>)}</span>;
}
export function EightPointStar({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <path d="M32 2 38 25.5 62 32 38 38.5 32 62 26 38.5 2 32 26 25.5 32 2Z" stroke="currentColor" strokeWidth="1.1"/>
    <path d="M32 14 35.5 28.5 50 32 35.5 35.5 32 50 28.5 35.5 14 32 28.5 28.5 32 14Z" fill="currentColor" opacity=".42"/>
  </svg>;
}
export function OrbitLines({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 280 280" fill="none" aria-hidden="true">
    <circle cx="140" cy="140" r="108" stroke="currentColor" strokeOpacity=".5"/>
    <circle cx="140" cy="140" r="82" stroke="currentColor" strokeOpacity=".25" strokeDasharray="2 7"/>
    <path d="M140 0v280M0 140h280M41 41l198 198M239 41 41 239" stroke="currentColor" strokeOpacity=".2"/>
    <circle cx="140" cy="32" r="3" fill="currentColor"/><circle cx="248" cy="140" r="3" fill="currentColor"/><circle cx="140" cy="248" r="3" fill="currentColor"/><circle cx="32" cy="140" r="3" fill="currentColor"/>
  </svg>;
}
export function FilmPerforation({ className = "" }: { className?: string }) {
  return <span className={`film-perforation ${className}`} aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i}/>)}</span>;
}
export function DecorativeGrid({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <span className={`decorative-grid ${className}`} style={style} aria-hidden="true"/>;
}
