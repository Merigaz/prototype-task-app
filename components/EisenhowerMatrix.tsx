"use client";

import { Matrixes, Tasks } from "../app/matrix/page";
import Quadrant from "./Quadrant";

type Props = {
  Matrixes: Matrixes[];
};

export default function EisenhowerMatrix({ Matrixes }: Props) {
  return Matrixes.map((matrixdata) => (
    <div className="grid grid-cols-2 min-h-full relative" key={matrixdata.id}>
      <div className="matrix-v-line"></div>
      <div className="matrix-h-line"></div>
      <div className="intersection-glow"></div>
      {matrixdata.quadrants.map((quadrants) => (
        <Quadrant QuadrantsData={quadrants} key={quadrants.id} />
      ))}
    </div>
  ));
}
