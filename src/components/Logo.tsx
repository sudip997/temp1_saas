import React from "react";

export const Logo = ({
  width = 32,
  height = 32,
}: {
  width?: number;
  height?: number;
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={width}
      height={height}
      role="img"
      aria-label="Lumen"
      //   xmlns:c2pa="http://c2pa.org/manifest"
    >
      <defs>
        <linearGradient
          id="g"
          x1="8"
          y1="0"
          x2="56"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stop-color="#6F8BFF" />
          <stop offset="1" stop-color="#2A3BE0" />
        </linearGradient>
        <linearGradient
          id="s"
          x1="0"
          y1="0"
          x2="0"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stop-color="#fff" stop-opacity=".28" />
          <stop offset=".5" stop-color="#fff" stop-opacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#g)" />
      <rect width="64" height="64" rx="18" fill="url(#s)" />
      <circle
        cx="32"
        cy="33"
        r="14"
        fill="none"
        stroke="#fff"
        stroke-width="5.5"
        stroke-linecap="round"
        stroke-dasharray="66 22"
      />
      <circle cx="43" cy="22" r="3.6" fill="#fff" />
    </svg>
  );
};
