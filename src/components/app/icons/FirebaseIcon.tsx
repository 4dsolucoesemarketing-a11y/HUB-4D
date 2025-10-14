import type { SVGProps } from "react";

export function FirebaseIcon(props: SVGProps<SVGSVGElement>) {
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
        d="M9.135 18.358L4.232 4.43h15.536l-1.452 4.093l-6.315 11.232c-.34.603-1.386.603-1.725 0m4.408-11.233L12.09 9.38L9.845 5.56h4.698Z"
      ></path>
    </svg>
  );
}
