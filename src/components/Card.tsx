import type { PropsWithChildren } from "react";
import "./Card.css";

type CardProps = {
  title?: string;
  thumbnail?: string;
};
export const Card = ({
  title,
  thumbnail,
  children,
}: PropsWithChildren<CardProps>) => {
  return (
    <div className="card">
      {thumbnail && (
        //   <div
        //     style={{ backgroundImage: `url('${thumbnail}')` }}
        //     className="card-thumbnail"
        //   />
        <div className="card-thumbnail">
          <img src={thumbnail} />
        </div>
      )}
      <div className="card-body">
        {title && <h3>{title}</h3>}
        {children}
      </div>
    </div>
  );
};
