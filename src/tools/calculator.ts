import { tool } from "@langchain/core/tools";
import { z } from "zod";

function getCalculator(a: number, b: number) {
  return a + b;
}

export const calculatorTool = tool(
  async ({ a, b }) => {
    return getCalculator(a, b).toString();
  },
  {
    name: "calculator",
    description: "Adds two numbers together.",
    schema: z.object({
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    }),
  }
);