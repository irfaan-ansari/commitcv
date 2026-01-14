import { ImageResponse } from "next/og";
import { Icons } from "@/components/icons";
import { siteConfig } from "@/lib/site.config";
import { truncate } from "@/lib/utils";

const { name, summary: sum } = siteConfig;
const summary = truncate(sum, 80);

async function loadAssets(): Promise<
  { name: string; data: Buffer; weight: 400 | 600; style: "normal" }[]
> {
  const [{ font: regular }, { font: semibold }] = await Promise.all([
    import("./regular.json").then((mod) => mod.default || mod),
    import("./semibold.json").then((mod) => mod.default || mod),
  ]);

  return [
    {
      name: "Space_Grotesk",
      data: Buffer.from(regular, "base64"),
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Space_Grotesk",
      data: Buffer.from(semibold, "base64"),
      weight: 600 as const,
      style: "normal" as const,
    },
  ];
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  const [fonts] = await Promise.all([loadAssets()]);

  return new ImageResponse(
    (
      <div
        tw="flex h-full w-full bg-white text-black relative"
        style={{ fontFamily: "Space_Grotesk" }}
      >
        <div
          tw="absolute inset-0 mask-t-from-50%"
          style={{
            backgroundImage: `
              linear-gradient(to right, #e7e5e4 1px, transparent 1px),
              linear-gradient(to bottom, #e7e5e4 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            backgroundPosition: "0 0, 0 0",
            maskImage:
              "repeating-linear-gradient(to right,black 0px,black 3px,transparent 3px,transparent 8px) radial-gradient(ellipse 70% 60% at 50% 0%, #000 60%, transparent 100%)",
          }}
        />

        <div tw="flex absolute flex-row items-center justify-center top-10 left-28">
          <div tw="bg-black rounded w-8 h-8 flex text-white items-center justify-center">
            <Icons.github />
          </div>
        </div>

        <div tw="flex flex-col absolute justify-center items-center inset-0 p-24 w-full h-full">
          <div tw="flex flex-col items-center justify-center text-center w-full h-full">
            <div tw="tracking-tight flex flex-col justify-center text-black text-balance font-semibold text-[80px]">
              {(title ?? name) || "Home"}
            </div>
            <div tw="text-[40px] text-gray-600 mt-6 text-balance font-normal">
              {description ?? summary}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 628,
      fonts,
    }
  );
}
