import React from "react";
import Squat from "./Squat";
import LegPress from "./LegPress";
import Lunge from "./Lunge";
import LegExtension from "./LegExtension";
import LegCurl from "./LegCurl";
import BulgarianSplitSquat from "./BulgarianSplitSquat";
import HipThrust from "./HipThrust";
import Deadlift from "./Deadlift";
import StepUp from "./StepUp";
import CalfRaise from "./CalfRaise";

export default function LowerExercises({ onSelect }) {
  return (
    <div className="plan-wrap">
      <Squat onSelect={onSelect} />
      <LegPress onSelect={onSelect} />
      <Lunge onSelect={onSelect} />
      <LegExtension onSelect={onSelect} />
      <LegCurl onSelect={onSelect} />
      <BulgarianSplitSquat onSelect={onSelect} />
      <HipThrust onSelect={onSelect} />
      <Deadlift onSelect={onSelect} />
      <StepUp onSelect={onSelect} />
      <CalfRaise onSelect={onSelect} />
    </div>
  );
}
