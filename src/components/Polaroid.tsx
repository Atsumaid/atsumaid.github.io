import "./Polaroid.css";

type PolaroidProps = {
  orientation?: "portrait" | "landscape";
  src: string;
  height?: number;
  width?: number;
};
export const Polaroid = ({
  orientation = "portrait",
  src,
  height,
  width,
}: PolaroidProps) => {
  const aspectRatio = 0.8;
  const calcHeight = height
    ? height
    : width
      ? orientation === "portrait"
        ? width / aspectRatio
        : width * aspectRatio
      : 500;
  const calcWidth = width
    ? width
    : height
      ? orientation === "portrait"
        ? height * aspectRatio
        : height / aspectRatio
      : 400;

  const borderSx: React.CSSProperties = {
    background: "#FBFBFB",
    borderRadius: "5px",
    padding:
      orientation === "portrait"
        ? `${calcWidth * 0.075}px`
        : `${calcHeight * 0.075}px`,
    paddingBottom:
      orientation === "portrait" ? `${calcHeight * 0.25}px` : "auto",
    paddingRight:
      orientation === "landscape" ? `${calcWidth * 0.25}px` : "auto",
    transform: `rotate(${Math.random() * 4 - 2}deg)`,
  };

  const imageSx: React.CSSProperties = {
    backgroundImage: `url(${src})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    boxShadow: "inset #00000050 2px 2px 6px 0",
    flexShrink: "0",
    height: `${calcHeight}px`,
    width: `${calcWidth}px`,
  };
  return (
    <div style={borderSx} className="polaroid">
      <div style={imageSx} />
    </div>
  );
};
