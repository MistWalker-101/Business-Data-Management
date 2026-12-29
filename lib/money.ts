/** ₹1,50,000: Indian grouping, with a real minus sign. */
export const rs = (n: number) => `${n < 0 ? "−" : ""}₹${Math.abs(Math.round(n)).toLocaleString("en-IN")}`;
export const signed = (n: number) => (n > 0 ? `+${rs(n)}` : n < 0 ? rs(n) : "no change");
