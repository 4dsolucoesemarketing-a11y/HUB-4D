import type { SVGProps } from "react";

export function NotionIcon(props: SVGProps<SVGSVGElement>) {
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
        d="M14.61 2.923L4.23 21.077h2.96l2.05-4.44h6.58l.45-1.07H9.23L14.61 2.923zm-3.04 1.15l-1.3 2.83l-.33.72l-2.6 5.62h6.2l-1.97-9.17zM9.9 19.387l-1.63-3.53l.33-.72l.46-1h1.3l.46 1l.33.72l1.63 3.53h7.24V2.923h-1.7v16.464H9.9z"
      ></path>
    </svg>
  );
}
