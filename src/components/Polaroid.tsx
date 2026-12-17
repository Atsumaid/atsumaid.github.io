import { useState, type CSSProperties } from "react";
import "./Polaroid.css";

const ASPECT_RATIO = 0.8;
const DEFAULT_HEIGHT = 500;
const DEFAULT_WIDTH = 400;

type PolaroidProps = {
  orientation?: "portrait" | "landscape";
  src: string;
  height?: number;
  width?: number;
};

/** If only one of `height`/`width` is given, the other follows the aspect ratio. */
const getImageSize = ({
  orientation,
  height,
  width,
}: Pick<PolaroidProps, "orientation" | "height" | "width">) => {
  const widthPerHeight =
    orientation === "portrait" ? ASPECT_RATIO : 1 / ASPECT_RATIO;
  return {
    height: height ?? (width ? width / widthPerHeight : DEFAULT_HEIGHT),
    width: width ?? (height ? height * widthPerHeight : DEFAULT_WIDTH),
  };
};

export const Polaroid = ({
  orientation = "portrait",
  src,
  height,
  width,
}: PolaroidProps) => {
  // Picked once per mount so the photo doesn't jump to a new angle on re-render.
  const [tilt] = useState(() => Math.random() * 4 - 2);
  const size = getImageSize({ orientation, height, width });

  // The thick edge of the frame is at the bottom, or on the right in landscape.
  const framePadding: CSSProperties =
    orientation === "portrait"
      ? {
          padding: `${size.width * 0.075}px`,
          paddingBottom: `${size.height * 0.25}px`,
        }
      : {
          padding: `${size.height * 0.075}px`,
          paddingRight: `${size.width * 0.25}px`,
        };

  const frameStyle: CSSProperties = {
    background: "#FBFBFB",
    borderRadius: "5px",
    ...framePadding,
    transform: `rotate(${tilt}deg)`,
  };

  const imageStyle: CSSProperties = {
    backgroundImage: `url(${src})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    boxShadow: "inset #00000050 2px 2px 6px 0",
    flexShrink: "0",
    height: `${size.height}px`,
    width: `${size.width}px`,
  };

  return (
    <div style={frameStyle} className="polaroid">
      <div style={imageStyle} />
    </div>
  );
};
