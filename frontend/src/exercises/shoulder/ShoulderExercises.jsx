import React from "react";
import ShoulderPress from "./ShoulderPress";
import DumbbellShoulderPress from "./DumbbellShoulderPress";
import SideLateralRaise from "./SideLateralRaise";
import FrontRaise from "./FrontRaise";
import RearDeltFly from "./RearDeltFly";
import UprightRow from "./UprightRow";
import ArnoldPress from "./ArnoldPress";
import BarbellOverheadPress from "./BarbellOverheadPress";
import CableLateralRaise from "./CableLateralRaise";
import SmithMachineShoulderPress from "./SmithMachineShoulderPress";

export default function ShoulderExercises({ onSelect }) {
  return (
    <div className="plan-wrap">
      <ShoulderPress onSelect={onSelect} />
      <DumbbellShoulderPress onSelect={onSelect} />
      <SideLateralRaise onSelect={onSelect} />
      <FrontRaise onSelect={onSelect} />
      <RearDeltFly onSelect={onSelect} />
      <UprightRow onSelect={onSelect} />
      <ArnoldPress onSelect={onSelect} />
      <BarbellOverheadPress onSelect={onSelect} />
      <CableLateralRaise onSelect={onSelect} />
      <SmithMachineShoulderPress onSelect={onSelect} />
    </div>
  );
}
