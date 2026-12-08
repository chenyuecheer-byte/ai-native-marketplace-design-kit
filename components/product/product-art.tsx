"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import type { ProductArtKind } from "@/lib/types";

type ProductArtProps = {
  kind: ProductArtKind;
  title: string;
  color: string;
  accent: string;
  className?: string;
  large?: boolean;
  imageSrc?: string;
  imageAlt?: string;
};

const outline = "#1C271F";

function Camera({ accent }: { accent: string }) {
  return (
    <>
      <path d="M96 111h42l13-21h98l13 21h42c13 0 23 10 23 23v106c0 13-10 23-23 23H96c-13 0-23-10-23-23V134c0-13 10-23 23-23Z" fill="#F4F0E3" stroke={outline} strokeWidth="5" />
      <path d="M73 160h254v79c0 13-10 23-23 23H96c-13 0-23-10-23-23v-79Z" fill={accent} opacity=".24" />
      <circle cx="200" cy="190" r="72" fill="#222D25" stroke={outline} strokeWidth="5" />
      <circle cx="200" cy="190" r="49" fill="#50645A" stroke={outline} strokeWidth="4" />
      <circle cx="200" cy="190" r="31" fill="#BBD4D6" stroke={outline} strokeWidth="4" />
      <path d="M184 167c10-8 28-5 35 6" stroke="#F7F1E4" strokeWidth="6" strokeLinecap="round" opacity=".85" />
      <rect x="99" y="128" width="48" height="22" rx="7" fill="#D7FF77" stroke={outline} strokeWidth="4" />
      <circle cx="294" cy="137" r="10" fill="#F5A38E" stroke={outline} strokeWidth="4" />
      <path d="M118 83c5-26 19-43 42-53M282 83c-5-26-19-43-42-53" stroke={outline} strokeWidth="9" strokeLinecap="round" />
    </>
  );
}

function Chair({ accent }: { accent: string }) {
  return (
    <>
      <ellipse cx="201" cy="313" rx="133" ry="20" fill="#1C271F" opacity=".12" />
      <path d="M111 228v75M291 228v75" stroke={outline} strokeWidth="13" strokeLinecap="round" />
      <path d="M91 92c23-42 80-58 129-37 34 15 54 53 46 87l-12 72H106l-15-122Z" fill="#F6F0E2" stroke={outline} strokeWidth="5" />
      <path d="M123 72c19-15 43-20 68-17 32 3 58 24 69 53-32 18-79 17-111 1-17-9-24-18-26-37Z" fill={accent} opacity=".35" />
      <path d="M95 211c-21 6-37 31-30 52 8 24 45 37 83 36h105c34-1 66-14 72-37 5-21-11-43-36-49-55-14-139-14-194-2Z" fill="#F3E8D2" stroke={outline} strokeWidth="5" />
      <path d="M88 224c40 20 90 25 138 20 47-4 85-14 111-28" fill="none" stroke={outline} strokeWidth="4" opacity=".3" />
      <path d="M120 281l-9 33M283 281l9 33" stroke={outline} strokeWidth="12" strokeLinecap="round" />
    </>
  );
}

function Headphones({ accent }: { accent: string }) {
  return (
    <>
      <ellipse cx="200" cy="309" rx="116" ry="19" fill="#1C271F" opacity=".1" />
      <path d="M104 191v-30c0-69 42-112 96-112s96 43 96 112v30" fill="none" stroke={outline} strokeWidth="23" strokeLinecap="round" />
      <path d="M125 188v-27c0-49 30-82 75-82s75 33 75 82v27" fill="none" stroke="#F4F0E3" strokeWidth="10" strokeLinecap="round" />
      <rect x="76" y="172" width="67" height="128" rx="30" fill={accent} stroke={outline} strokeWidth="5" />
      <rect x="257" y="172" width="67" height="128" rx="30" fill={accent} stroke={outline} strokeWidth="5" />
      <rect x="95" y="188" width="30" height="92" rx="15" fill="#DDD7CB" stroke={outline} strokeWidth="4" />
      <rect x="275" y="188" width="30" height="92" rx="15" fill="#DDD7CB" stroke={outline} strokeWidth="4" />
      <path d="M315 262c0 35-23 51-55 51" fill="none" stroke={outline} strokeWidth="8" strokeLinecap="round" />
      <circle cx="258" cy="313" r="8" fill="#D7FF77" stroke={outline} strokeWidth="3" />
    </>
  );
}

function Keyboard({ accent }: { accent: string }) {
  return (
    <>
      <ellipse cx="200" cy="303" rx="148" ry="22" fill="#1C271F" opacity=".12" />
      <path d="M64 125h272c15 0 27 12 27 27v103c0 15-12 27-27 27H64c-15 0-27-12-27-27V152c0-15 12-27 27-27Z" fill="#F4EFE2" stroke={outline} strokeWidth="6" />
      <rect x="48" y="142" width="304" height="111" rx="15" fill={accent} opacity=".3" />
      {[0, 1, 2].map((row) =>
        Array.from({ length: row === 2 ? 7 : 11 }).map((_, index) => (
          <rect
            key={`${row}-${index}`}
            x={67 + index * 24 + (row === 2 ? 18 : 0)}
            y={157 + row * 27}
            width={row === 2 && index === 6 ? 59 : 18}
            height="19"
            rx="4"
            fill={row === 1 && index === 4 ? "#D7FF77" : "#FFFDF8"}
            stroke={outline}
            strokeWidth="2.5"
          />
        )),
      )}
      <path d="M317 125c-3-41 12-67 42-84" fill="none" stroke={outline} strokeWidth="8" strokeLinecap="round" />
    </>
  );
}

function Vase({ accent }: { accent: string }) {
  return (
    <>
      <ellipse cx="196" cy="316" rx="102" ry="18" fill="#1C271F" opacity=".12" />
      <path d="M175 74c-3-26 9-46 24-46 16 0 27 20 24 46l-8 54c44 31 69 75 61 129-8 50-45 70-101 64-58-6-90-35-79-82 12-49 39-78 83-95l-4-70Z" fill={accent} stroke={outline} strokeWidth="6" />
      <path d="M143 99c-15-44-8-72 15-87M198 94C200 47 221 21 249 8M232 112c33-23 59-22 82-9" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round" />
      <path d="M101 44c44-16 75-12 102 5-24 26-56 35-87 25-15-5-21-15-15-30Z" fill="#B7D464" stroke={outline} strokeWidth="4" />
      <path d="M231 32c26-26 55-29 84-10 2 33-18 53-53 54-24 1-37-15-31-44Z" fill="#D7FF77" stroke={outline} strokeWidth="4" />
      <path d="M161 200c35 10 92 9 126-2M150 240c43 12 96 13 139 0" fill="none" stroke="#FFF9EC" strokeWidth="5" opacity=".45" strokeLinecap="round" />
    </>
  );
}

function Jacket({ accent }: { accent: string }) {
  return (
    <>
      <ellipse cx="201" cy="318" rx="128" ry="18" fill="#1C271F" opacity=".12" />
      <path d="m151 70-85 45 29 89 50-19 7 126h99l8-126 49 19 30-89-86-45-51 34-50-34Z" fill="#F4EFE4" stroke={outline} strokeWidth="6" strokeLinejoin="round" />
      <path d="m151 70-55 29 31 75 31-12 18-77-25-15Z" fill={accent} opacity=".48" />
      <path d="m252 70 54 29-31 75-31-12-17-77 25-15Z" fill={accent} opacity=".48" />
      <path d="M177 70 203 90l26-20M203 90v144" fill="none" stroke={outline} strokeWidth="5" />
      <path d="M170 89c-10 43-16 84-14 123M236 89c10 43 16 84 14 123" fill="none" stroke={outline} strokeWidth="4" />
      <rect x="155" y="157" width="39" height="42" rx="5" fill="none" stroke={outline} strokeWidth="4" />
      <rect x="210" y="157" width="39" height="42" rx="5" fill="none" stroke={outline} strokeWidth="4" />
      <circle cx="203" cy="116" r="3.5" fill={outline} />
      <circle cx="203" cy="137" r="3.5" fill={outline} />
      <circle cx="203" cy="158" r="3.5" fill={outline} />
    </>
  );
}

function Coffee({ accent }: { accent: string }) {
  return (
    <>
      <ellipse cx="200" cy="318" rx="122" ry="18" fill="#1C271F" opacity=".13" />
      <path d="M86 71h224l-21 82H107L86 71Z" fill="#F4EFE3" stroke={outline} strokeWidth="6" />
      <rect x="99" y="151" width="200" height="143" rx="20" fill="#F8F4EA" stroke={outline} strokeWidth="6" />
      <rect x="123" y="178" width="95" height="54" rx="8" fill="#29372E" stroke={outline} strokeWidth="4" />
      <path d="M137 201h67" stroke="#D7FF77" strokeWidth="5" strokeLinecap="round" />
      <circle cx="259" cy="202" r="20" fill={accent} stroke={outline} strokeWidth="5" />
      <circle cx="259" cy="202" r="7" fill="#F5F0E6" stroke={outline} strokeWidth="3" />
      <path d="M131 257h92c9 0 16 7 16 16v32h-50v-48" fill="none" stroke={outline} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="230" y="264" width="47" height="20" rx="10" fill="#D7FF77" stroke={outline} strokeWidth="4" />
      <path d="M170 103h52" stroke={outline} strokeWidth="7" strokeLinecap="round" />
      <path d="M181 63c-7-16 5-25 0-37M205 63c-7-16 5-25 0-37M229 63c-7-16 5-25 0-37" fill="none" stroke={outline} strokeWidth="4" strokeLinecap="round" opacity=".55" />
    </>
  );
}

function Books({ accent }: { accent: string }) {
  return (
    <>
      <ellipse cx="200" cy="312" rx="137" ry="20" fill="#1C271F" opacity=".12" />
      <path d="M91 84h222v44H91z" fill="#D7FF77" stroke={outline} strokeWidth="5" />
      <path d="M113 132h202v48H113z" fill={accent} stroke={outline} strokeWidth="5" />
      <path d="M86 184h236v55H86z" fill="#F4EFE3" stroke={outline} strokeWidth="5" />
      <path d="M105 243h198v54H105z" fill="#EEB8A8" stroke={outline} strokeWidth="5" />
      <path d="M113 132v48M86 184v55M105 243v54" stroke={outline} strokeWidth="4" opacity=".55" />
      <path d="M297 64v165" stroke={outline} strokeWidth="5" />
      <path d="M316 68c28 16 38 44 28 83-43-9-63-32-58-69l30-14Z" fill="#B4D569" stroke={outline} strokeWidth="4" />
      <path d="M130 153h84M111 209h116M128 270h95" stroke="#FFFDF7" strokeWidth="5" strokeLinecap="round" opacity=".75" />
    </>
  );
}

function Speaker({ accent }: { accent: string }) {
  return (
    <>
      <ellipse cx="200" cy="310" rx="102" ry="17" fill="#1C271F" opacity=".12" />
      <rect x="83" y="67" width="234" height="232" rx="66" fill="#F3EEE2" stroke={outline} strokeWidth="6" />
      <rect x="100" y="84" width="200" height="198" rx="52" fill={accent} opacity=".3" />
      <circle cx="200" cy="174" r="67" fill="#26342B" stroke={outline} strokeWidth="5" />
      <circle cx="200" cy="174" r="43" fill="#4F6559" stroke={outline} strokeWidth="4" />
      <circle cx="200" cy="174" r="19" fill="#B8D3D0" stroke={outline} strokeWidth="4" />
      <path d="M150 265h100" stroke={outline} strokeWidth="7" strokeLinecap="round" />
      <circle cx="169" cy="265" r="6" fill="#D7FF77" stroke={outline} strokeWidth="3" />
      <path d="M318 128c19 18 23 38 13 60" fill="none" stroke={outline} strokeWidth="5" strokeLinecap="round" opacity=".45" />
    </>
  );
}

function Lamp({ accent }: { accent: string }) {
  return (
    <>
      <ellipse cx="200" cy="316" rx="102" ry="17" fill="#1C271F" opacity=".12" />
      <path d="M200 124v160M146 292c0-28 22-50 54-50s54 22 54 50" fill="none" stroke={outline} strokeWidth="10" strokeLinecap="round" />
      <path d="M119 104c8-57 38-85 81-85s73 28 81 85H119Z" fill={accent} stroke={outline} strokeWidth="6" />
      <path d="M144 65c14-22 34-33 56-33s42 11 56 33" fill="#FFF4D2" stroke={outline} strokeWidth="4" />
      <path d="M150 118h100" stroke="#D7FF77" strokeWidth="8" strokeLinecap="round" />
      <path d="M200 225h.1" stroke={outline} strokeWidth="16" strokeLinecap="round" />
      <path d="M66 70c-12 28-8 52 12 73M334 70c12 28 8 52-12 73" fill="none" stroke="#1C271F" strokeWidth="4" strokeLinecap="round" opacity=".25" />
    </>
  );
}

function DefaultArt({ accent }: { accent: string }) {
  return (
    <>
      <rect x="83" y="72" width="234" height="216" rx="36" fill="#F4EFE3" stroke={outline} strokeWidth="6" />
      <path d="M132 227 174 157l41 35 32-53 22 88H132Z" fill={accent} opacity=".48" stroke={outline} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="154" cy="122" r="18" fill="#D7FF77" stroke={outline} strokeWidth="4" />
    </>
  );
}

export function ProductArt({ kind, title, color, accent, className, large = false, imageSrc, imageAlt }: ProductArtProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [imageSrc]);

  const renderArt = () => {
    switch (kind) {
      case "camera":
        return <Camera accent={accent} />;
      case "chair":
        return <Chair accent={accent} />;
      case "headphones":
        return <Headphones accent={accent} />;
      case "keyboard":
        return <Keyboard accent={accent} />;
      case "vase":
        return <Vase accent={accent} />;
      case "jacket":
        return <Jacket accent={accent} />;
      case "coffee":
        return <Coffee accent={accent} />;
      case "books":
        return <Books accent={accent} />;
      case "speaker":
        return <Speaker accent={accent} />;
      case "lamp":
        return <Lamp accent={accent} />;
      default:
        return <DefaultArt accent={accent} />;
    }
  };

  const hasPhoto = Boolean(imageSrc && !imageFailed);

  return (
    <div
      className={cn("product-art", hasPhoto && "product-art--photo", className)}
      style={{ backgroundColor: color }}
      role="img"
      aria-label={hasPhoto ? (imageAlt ?? `Photo of ${title}`) : `${title} illustration`}
      data-testid="product-art"
    >
      {hasPhoto ? (
        <Image
          src={imageSrc!}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 760px) 50vw, (max-width: 940px) 33vw, 25vw"
          className="product-art__image"
          data-testid="product-photo"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <>
          <span className="product-art__orb product-art__orb--one" />
          <span className="product-art__orb product-art__orb--two" />
          <svg viewBox="0 0 400 360" className={cn("product-art__svg", large && "product-art__svg--large")} aria-hidden="true">
            {renderArt()}
          </svg>
          <span className="product-art__grain" aria-hidden="true" />
        </>
      )}
    </div>
  );
}
