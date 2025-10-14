import type { SVGProps } from "react";

export function FigmaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      {...props}
    >
      <path
        fill="currentColor"
        d="M12 24c2.2 0 4-1.8 4-4v-4H8v4c0 2.2 1.8 4 4 4m-4-8h4V8H8z"
      ></path>
      <path
        fill="currentColor"
        d="M8 8H4c-2.2 0-4-1.8-4-4s1.8-4 4-4h4zm4 4V0h4c2.2 0 4 1.8 4 4s-1.8 4-4 4zm4-4.02c0-2.2-1.8-4-4-4v8c2.2 0 4-1.8 4-4"
      ></path>
    </svg>
  );
}
