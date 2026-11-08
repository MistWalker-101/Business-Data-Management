"use client";

import Elasticity from "./Elasticity";
import OpportunityCost from "./OpportunityCost";
import Scarcity from "./Scarcity";
import Specialisation from "./Specialisation";
import SupplyDemand from "./SupplyDemand";
import Utility from "./Utility";

export type SandboxKind = "supply-demand" | "elasticity" | "utility" | "scarcity" | "opportunity-cost" | "specialisation";

export default function Sandbox({ kind }: { kind: SandboxKind }) {
  switch (kind) {
    case "supply-demand":
      return <SupplyDemand />;
    case "elasticity":
      return <Elasticity />;
    case "scarcity":
      return <Scarcity />;
    case "opportunity-cost":
      return <OpportunityCost />;
    case "specialisation":
      return <Specialisation />;
    default:
      return <Utility />;
  }
}
