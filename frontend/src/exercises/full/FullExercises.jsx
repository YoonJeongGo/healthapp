import React from "react";
import Deadlift from "./Deadlift";
import CleanAndPress from "./CleanAndPress";
import Snatch from "./Snatch";
import BurpeeTest from "./BurpeeTest";
import KettlebellSwing from "./KettlebellSwing";
import MountainClimber from "./MountainClimber";
import SquatToPress from "./SquatToPress";
import StepUpToKneeRaise from "./StepUpToKneeRaise";
import PushUpToRow from "./PushUpToRow";
import PlankToPushUp from "./PlankToPushUp";

export default function FullExercises({ onSelect }) {
  return (
    <div className="plan-wrap">
      <Deadlift onSelect={onSelect} />
      <CleanAndPress onSelect={onSelect} />
      <Snatch onSelect={onSelect} />
      <BurpeeTest onSelect={onSelect} />
      <KettlebellSwing onSelect={onSelect} />
      <MountainClimber onSelect={onSelect} />
      <SquatToPress onSelect={onSelect} />
      <StepUpToKneeRaise onSelect={onSelect} />
      <PushUpToRow onSelect={onSelect} />
      <PlankToPushUp onSelect={onSelect} />
    </div>
  );
}
