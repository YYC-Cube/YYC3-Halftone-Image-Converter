import { describe, expect, it } from "vitest";
import { cn } from "../src/lib/utils";

describe("cn 样式类合并", () => {
  it("合并并去重冲突 Tailwind 类", () => {
    expect(cn("px-2", "px-6", "font-bold")).toBe("px-6 font-bold");
  });
  it("忽略条件假值", () => {
    expect(cn("flex", false && "hidden", undefined, "gap-2")).toBe("flex gap-2");
  });
});
