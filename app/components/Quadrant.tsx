"use client";

import { useDroppable } from "@dnd-kit/react";
import { ReactNode, useState } from "react";
import DroppableQuadrant from "./DroppableQuadrant";
interface dataquadrant {
  children: ReactNode;
  data: any;
  isDropped: any;
}

export default function Quadrant({ data, children }: dataquadrant) {
  const dataquadrants = data;

  switch (dataquadrants.quadrant) {
    case 1:
      return (
        <section className="quadrant-matrix">
          <div className="flex flex-col">
            <h4 className="text-sm font-black text-luminous-cyan flex items-center gap-2 uppercase font-display">
              <span className="size-1.5 rounded-full bg-luminous-cyan shadow-[0_0_10px_#00F5FF]"></span>
              EXECUTE
            </h4>
            <span className="text-[8px] font-black text-luminous-cyan/40 uppercase tracking-[0.2em] antialiased font-display">
              Urgent &amp; Important
            </span>
          </div>
          <DroppableQuadrant id={dataquadrants.id}>
            {children}
          </DroppableQuadrant>
        </section>
      );

    case 2:
      return (
        <section className="quadrant-matrix" key={dataquadrants.id}>
          <div className="flex flex-col">
            <h4 className="text-sm font-black text-soft-teal flex items-center gap-2 uppercase tracking-widest font-display text-right">
              <span className="size-1.5 rounded-full bg-soft-teal shadow-[0_0_10px_#2DD4BF]"></span>
              STRATEGIZE
            </h4>
            <span className="text-[8px] font-black text-soft-teal/40 uppercase tracking-[0.2em] antialiased font-display">
              Future Focused
            </span>
          </div>
        </section>
      );

    case 3:
      return (
        <section className="quadrant-matrix" key={dataquadrants.id}>
          <div className="flex flex-col">
            <h4 className="text-sm font-black text-luminous-violet flex items-center gap-2 uppercase tracking-widest font-display">
              <span className="size-1.5 rounded-full bg-luminous-violet shadow-[0_0_10px_#9D00FF]"></span>
              ASSIGN
            </h4>
            <span className="text-[8px] font-black text-luminous-violet/40 uppercase tracking-[0.2em] antialiased font-display">
              Delegate Action
            </span>
          </div>
        </section>
      );

    case 4:
      return (
        <section className="quadrant-matrix" key={dataquadrants.id}>
          <div className="flex flex-col">
            <h4 className="text-sm font-black text-deep-magenta flex items-center gap-2 uppercase tracking-widest font-display text-right">
              <span className="size-1.5 rounded-full bg-deep-magenta shadow-[0_0_10px_#FF00FF]"></span>
              ARCHIVE
            </h4>
            <span className="text-[8px] font-black text-deep-magenta/40 uppercase tracking-[0.2em] antialiased font-display">
              Eliminate Noise
            </span>
          </div>
        </section>
      );

    default:
      return null;
  }
}
