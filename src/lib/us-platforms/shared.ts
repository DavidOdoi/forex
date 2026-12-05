export type Software = "native" | "mt4" | "mt5" | "tradingview" | "prorealtime" | "thinkorswim";
export const softwareNames: Record<Software, string> = { native:"Broker web/mobile", mt4:"MetaTrader 4", mt5:"MetaTrader 5", tradingview:"TradingView", prorealtime:"ProRealTime", thinkorswim:"thinkorswim" };
export type ComparisonProvider = { id:string; name:string; category:string; platforms:Software[]; beginnerInterface:boolean; pricing:string; limitation:string; href:string; isAffiliate:boolean; rel:string };
