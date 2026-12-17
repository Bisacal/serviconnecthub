import { expect, test } from "bun:test";

import { NIGERIA_STATES, lgaOptions, lgasForState, resolveState, stateLabel } from "../src/lib/nigeria-locations";

test("covers all 36 states and the FCT with no duplicates", () => {
  expect(NIGERIA_STATES.length).toBe(37);
  expect(new Set(NIGERIA_STATES.map((item) => item.value)).size).toBe(37);
  expect(stateLabel("FCT")).toBe("Federal Capital Territory (FCT)");
  for (const name of ["Abia", "Lagos", "Kano", "Rivers", "Zamfara", "Akwa Ibom", "Cross River"]) {
    expect(NIGERIA_STATES.some((item) => item.value === name)).toBe(true);
  }
});

test("each state has its own LGAs, 774 in total", () => {
  const counts: Record<string, number> = { Abia: 17, Adamawa: 21, "Akwa Ibom": 31, Anambra: 21, Bauchi: 20, Bayelsa: 8, Benue: 23, Borno: 27, "Cross River": 18, Delta: 25, Ebonyi: 13, Edo: 18, Ekiti: 16, Enugu: 17, Gombe: 11, Imo: 27, Jigawa: 27, Kaduna: 23, Kano: 44, Katsina: 34, Kebbi: 21, Kogi: 21, Kwara: 16, Lagos: 20, Nasarawa: 13, Niger: 25, Ogun: 20, Ondo: 18, Osun: 30, Oyo: 33, Plateau: 17, Rivers: 23, Sokoto: 23, Taraba: 16, Yobe: 17, Zamfara: 14, FCT: 6 };
  let total = 0;
  for (const item of NIGERIA_STATES) {
    expect([item.value, item.lgas.length]).toEqual([item.value, counts[item.value] ?? -1]);
    expect(new Set(item.lgas).size).toBe(item.lgas.length);
    total += item.lgas.length;
  }
  expect(total).toBe(774);
  expect(lgasForState("Lagos")).toContain("Ikeja");
  expect(lgasForState("Lagos")).not.toContain("Bwari");
});

test("existing saved locations keep resolving and are preserved", () => {
  expect(resolveState("FCT")).toBe("FCT");
  expect(resolveState("Abuja, FCT")).toBe("FCT");
  expect(resolveState("Wuse, Abuja")).toBe("FCT");
  expect(resolveState("Nasarawa")).toBe("Nasarawa");
  expect(resolveState("Lagos State")).toBe("Lagos");
  expect(resolveState("")).toBe("");
  expect(lgaOptions("FCT", "Karu")[0]).toBe("Karu");
});
