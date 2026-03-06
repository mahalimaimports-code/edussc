'use client';

import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';

export default function ZoomViewer({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-2xl bg-white p-2 shadow-card sm:p-4">
      <TransformWrapper
        initialScale={1}
        minScale={1}
        maxScale={4}
        centerOnInit
        wheel={{ step: 0.12 }}
        doubleClick={{ disabled: false }}
        pinch={{ step: 5 }}
      >
        <TransformComponent wrapperClass="!w-full" contentClass="!w-full">
          <img src={src} alt={alt} className="h-auto w-full select-none rounded-xl" draggable={false} />
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
