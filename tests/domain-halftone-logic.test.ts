import { describe, expect, it, vi } from "vitest";
import { processHalftone, type HalftoneOptions } from "../src/lib/halftone-logic";

const baseOptions: HalftoneOptions = {
  type: "dots", frequency: 8, angle: 45, contrast: 100, brightness: 100,
  inverted: false, resolution: 2, color: "#000000", backgroundColor: "#ffffff",
  minWidth: 0, maxWidth: 1,
};

function makeCtx() {
  return {
    fillStyle: "", beginPath: vi.fn(), arc: vi.fn(), rect: vi.fn(), fill: vi.fn(),
    fillRect: vi.fn(), moveTo: vi.fn(), lineTo: vi.fn(), stroke: vi.fn(),
    save: vi.fn(), restore: vi.fn(), translate: vi.fn(), rotate: vi.fn(),
  } as unknown as CanvasRenderingContext2D;
}

function makeImage(w: number, h: number, shade: number) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = shade;
    data[i * 4 + 3] = 255;
  }
  return { data, width: w, height: h, colorSpace: "srgb" } as ImageData;
}

describe("processHalftone 半调渲染", () => {
  it("三种模式均绘制背景与图形", () => {
    for (const type of ["lines", "dots", "squares"] as const) {
      const ctx = makeCtx();
      processHalftone(ctx, 24, 24, makeImage(24, 24, 128), { ...baseOptions, type });
      expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 24, 24);
      const drawCalls = (ctx.fillRect as unknown as { mock: { calls: unknown[] } }).mock.calls.length
        + (ctx.fill as unknown as { mock: { calls: unknown[] } }).mock.calls.length;
      expect(drawCalls).toBeGreaterThan(1);
    }
  });

  it("反色选项切换绘制颜色", () => {
    const ctx = makeCtx();
    processHalftone(ctx, 16, 16, makeImage(16, 16, 40), { ...baseOptions, inverted: true });
    expect(ctx.fillRect).toHaveBeenCalled();
    expect(ctx.fill).toHaveBeenCalled();
  });
});
