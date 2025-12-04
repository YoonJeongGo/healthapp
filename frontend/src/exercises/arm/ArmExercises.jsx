import React from "react";
import BarbellCurl from "./BarbellCurl";
import DumbbellAlternateCurl from "./DumbbellAlternateCurl";
import HammerCurl from "./HammerCurl";
import PreacherCurl from "./PreacherCurl";
import ConcentrationCurl from "./ConcentrationCurl";
import TricepsPushdown from "./TricepsPushdown";
import TricepsKickback from "./TricepsKickback";
import CloseGripBenchPress from "./CloseGripBenchPress";
import OverheadTricepsExtension from "./OverheadTricepsExtension";
import Dips from "./Dips";

export default function ArmExercises({ onSelect }) {
  return (
    <div className="plan-wrap">
      <BarbellCurl onSelect={onSelect} />
      <DumbbellAlternateCurl onSelect={onSelect} />
      <HammerCurl onSelect={onSelect} />
      <PreacherCurl onSelect={onSelect} />
      <ConcentrationCurl onSelect={onSelect} />
      <TricepsPushdown onSelect={onSelect} />
      <TricepsKickback onSelect={onSelect} />
      <CloseGripBenchPress onSelect={onSelect} />
      <OverheadTricepsExtension onSelect={onSelect} />
      <Dips onSelect={onSelect} />
    </div>
  );
}
