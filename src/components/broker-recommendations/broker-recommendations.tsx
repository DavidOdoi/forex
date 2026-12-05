import { brokerRecommendations } from "@/lib/broker-recommendations/model";
import { BrokerStrip } from "./broker-strip";

export function BrokerRecommendations({ excludeBroker, placement = "intro" }: { excludeBroker?: string; placement?: "intro" | "middle" }) {
  return <BrokerStrip initial={brokerRecommendations(null, "unavailable", undefined, excludeBroker)} excludeBroker={excludeBroker} placement={placement} />;
}
