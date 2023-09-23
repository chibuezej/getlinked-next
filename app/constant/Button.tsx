import React from "react";

interface GradientButtonProps {
  label: string;
  onSubmit?: (e: any) => void;
  width?: string;
  onClick?: () => void;
  type: "submit" | "button";
}

const gradientStyle = {
  background:
    "linear-gradient(270deg, #903AFF 0%, #D434FE 56.42%, #FF26B9 99.99%, #FE34B9 100%)",
};

function Button(props: GradientButtonProps) {
  return (
    <div
      style={gradientStyle}
      className="py-2 px-8 text-[16px] max-w-[172px] rounded-sm cursor-pointer"
    >
      {props.label}
    </div>
  );
}

export default Button;
