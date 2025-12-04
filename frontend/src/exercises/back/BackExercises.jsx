import React from "react";
import Deadlift from "./Deadlift";
import PullUp from "./PullUp";
import LatPulldown from "./LatPulldown";
import BentOverRow from "./BentOverRow";
import SeatedRow from "./SeatedRow";
import TBarRow from "./TBarRow";
import OneArmDumbbellRow from "./OneArmDumbbellRow";
import FacePull from "./FacePull";
import CableRow from "./CableRow";
import Hyperextension from "./Hyperextension";

export default function BackExercises({ onSelect }) {
  return (
    <div className="plan-wrap">
      <Deadlift onSelect={onSelect} />
      <PullUp onSelect={onSelect} />
      <LatPulldown onSelect={onSelect} />
      <BentOverRow onSelect={onSelect} />
      <SeatedRow onSelect={onSelect} />
      <TBarRow onSelect={onSelect} />
      <OneArmDumbbellRow onSelect={onSelect} />
      <FacePull onSelect={onSelect} />
      <CableRow onSelect={onSelect} />
      <Hyperextension onSelect={onSelect} />
    </div>
  );
}
