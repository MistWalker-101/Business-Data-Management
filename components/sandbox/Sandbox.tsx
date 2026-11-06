"use client";

import Elasticity from "./Elasticity";
import SupplyDemand from "./SupplyDemand";
import Utility from "./Utility";

export type SandboxKind = "supply-demand" | "elasticity" | "utility";

export default function Sandbox({ kind }: { kind: SandboxKind }) {
  if (kind === "supply-demand") return <SupplyDemand />;
  if (kind === "elasticity") return <Elasticity />;
  return <Utility />;
}
