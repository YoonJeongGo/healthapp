import React from "react";
import BenchPress from "./BenchPress";
import InclineBenchPress from "./InclineBenchPress";
import DumbbellFly from "./DumbbellFly";
import Dips from "./Dips";
import DeclineBenchPress from "./DeclineBenchPress";
import PushUp from "./PushUp";
import ChestPressMachine from "./ChestPressMachine";
import CableCrossover from "./CableCrossover";
import InclineDumbbellFly from "./InclineDumbbellFly";
import PecDeckFly from "./PecDeckFly";

export default function ChestExercises({ onSelect }) {
  return (
    <div className="plan-wrap">
      <BenchPress onSelect={onSelect} />
      <InclineBenchPress onSelect={onSelect} />
      <DumbbellFly onSelect={onSelect} />
      <Dips onSelect={onSelect} />
      <DeclineBenchPress onSelect={onSelect} />
      <PushUp onSelect={onSelect} />
      <ChestPressMachine onSelect={onSelect} />
      <CableCrossover onSelect={onSelect} />
      <InclineDumbbellFly onSelect={onSelect} />
      <PecDeckFly onSelect={onSelect} />
    </div>
  );
}
