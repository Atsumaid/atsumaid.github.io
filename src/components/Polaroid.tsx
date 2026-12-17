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
  const isPortrait = orientation === "portrait";
  const border = (isPortrait ? size.width : size.height) * 0.075;
  const right = isPortrait ? border : size.width * 0.25;
  const bottom = isPortrait ? size.height * 0.25 : border;
  const frameWidth = border + size.width + right;
  const frameHeight = border + size.height + bottom;

  const frameStyle: CSSProperties = {
    background: "#FBFBFB",
    borderRadius: "5px",
    width: `${frameWidth}px`,
    aspectRatio: `${frameWidth} / ${frameHeight}`,
    transform: `rotate(${tilt}deg)`,
  };

  // Placed in percentages so the photo scales with the frame on small screens.
  const imageStyle: CSSProperties = {
    backgroundImage: `url(${src})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    boxShadow: "inset #00000050 2px 2px 6px 0",
    position: "absolute",
    left: `${(border / frameWidth) * 100}%`,
    top: `${(border / frameHeight) * 100}%`,
    width: `${(size.width / frameWidth) * 100}%`,
    height: `${(size.height / frameHeight) * 100}%`,
  };

  return (
    <div style={frameStyle} className="polaroid">
      <div style={imageStyle} />
    </div>
  );
};
