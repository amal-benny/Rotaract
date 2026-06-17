import { defineNitroConfig } from "nitropack/config";

export default defineNitroConfig({
  preset: process.env.VERCEL ? "vercel" : undefined,
  // Only override output directory when NOT building on Vercel
  output: process.env.VERCEL
    ? undefined
    : {
        dir: "out",
        serverDir: "out/server",
        publicDir: "out", // Static files will build directly into this folder
      },
});
