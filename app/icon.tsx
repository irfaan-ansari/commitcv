import { Icons } from "@/components/icons";
import { ImageResponse } from "next/og";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div tw="flex items-center justify-center bg-black text-white w-full h-full">
        <Icons.github />
      </div>
    ),
    {
      ...size,
    }
  );
}
