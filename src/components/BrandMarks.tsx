import React from "react";
import type { ToolkitTool } from "@/data/portfolio";

export function MonogramLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Ashish S. Poduval Monogram"
    >
      {/* Bold slanted A */}
      <path
        d="M8.5 36L19.5 8H26.2L30.8 36H24.6L23.8 29.8H16.2L14 36H8.5ZM18.1 24.4H23.1L22.1 15.6L18.1 24.4Z"
        fill="#F8F8F8"
      />
      {/* Crisp yellow apostrophe / spark stroke */}
      <path d="M33.5 7.5L38 5L34.5 14.5L31.5 13L33.5 7.5Z" fill="#F4E000" />
    </svg>
  );
}

export function SparkStar({
  className = "h-5 w-5",
  color = "#F8F8F8",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 1L18.8 13.2L31 16L18.8 18.8L16 31L13.2 18.8L1 16L13.2 13.2L16 1Z"
        fill={color}
      />
    </svg>
  );
}

export function RedBrushUnderline({ className = "w-48 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 13.5C64 8.2 146 5.5 236 4.2"
        stroke="#FF2A2A"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M18 15.5C88 12.2 162 10.4 222 10.2"
        stroke="#FF2A2A"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function TechIcon({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: ToolkitTool["iconKey"];
  className?: string;
}) {
  switch (iconKey) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8V6H12.1V6.8H6.2C6.2 6.8 3 6.4 3 10.6C3 14.8 5.7 14.6 5.7 14.6H7.4V12.5C7.4 12.5 7.3 9.8 10.1 9.8H14.1C14.1 9.8 16.4 9.8 16.4 7.6V4.2C16.4 4.2 16.7 2 11.9 2ZM9.8 3.6C10.3 3.6 10.7 4 10.7 4.5C10.7 5 10.3 5.4 9.8 5.4C9.3 5.4 8.9 5 8.9 4.5C8.9 4 9.3 3.6 9.8 3.6Z"
            fill="currentColor"
          />
          <path
            d="M12.1 22C16.2 22 15.9 20.2 15.9 20.2V18H11.9V17.2H17.8C17.8 17.2 21 17.6 21 13.4C21 9.2 18.3 9.4 18.3 9.4H16.6V11.5C16.6 11.5 16.7 14.2 13.9 14.2H9.9C9.9 14.2 7.6 14.2 7.6 16.4V19.8C7.6 19.8 7.3 22 12.1 22ZM14.2 20.4C13.7 20.4 13.3 20 13.3 19.5C13.3 19 13.7 18.6 14.2 18.6C14.7 18.6 15.1 19 15.1 19.5C15.1 20 14.7 20.4 14.2 20.4Z"
            fill="#F4E000"
          />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3L5.5 19L12 21L18.5 19L20 3H4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8H15.5L15.1 11.5H9L9.3 15L12 15.8L14.7 15L14.9 13.2"
            stroke="#F4E000"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 3L5.5 19L12 21L18.5 19L20 3H4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8 8H16L14.8 11.5H9.5M14.8 11.5L14.4 15.2L12 16L9.6 15.2L9.4 13.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M10.5 10.5V16C10.5 17.1 9.7 17.6 8.6 17.3"
            stroke="#F4E000"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M16.5 11.4C15.9 10.7 14.3 10.6 13.9 11.7C13.5 12.8 16.9 13 16.7 15.2C16.5 16.9 14.5 17.3 13.4 16.5"
            stroke="#F4E000"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L21.5 12L12 21.5L2.5 12L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="9" r="1.6" fill="#F4E000" />
          <circle cx="12" cy="15.5" r="1.6" fill="currentColor" />
          <circle cx="15.5" cy="12" r="1.6" fill="#F4E000" />
          <path d="M12 10.6V13.9M12.9 9.9L14.6 11.2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.475 2 2 6.475 2 12C2 16.425 4.862 20.162 8.838 21.488C9.338 21.575 9.525 21.275 9.525 21.012C9.525 20.775 9.512 19.988 9.512 19.15C7 19.612 6.35 18.538 6.15 17.975C6.038 17.688 5.55 16.8 5.125 16.562C4.775 16.375 4.275 15.912 5.112 15.9C5.9 15.888 6.462 16.625 6.65 16.925C7.55 18.438 8.988 18.012 9.562 17.75C9.65 17.1 9.912 16.662 10.2 16.412C7.975 16.162 5.65 15.3 5.65 11.475C5.65 10.388 6.038 9.488 6.675 8.788C6.575 8.538 6.225 7.512 6.775 6.138C6.775 6.138 7.612 5.875 9.525 7.162C10.325 6.938 11.175 6.825 12.025 6.825C12.875 6.825 13.725 6.938 14.525 7.162C16.438 5.862 17.275 6.138 17.275 6.138C17.825 7.512 17.475 8.538 17.375 8.788C18.012 9.488 18.4 10.375 18.4 11.475C18.4 15.312 16.062 16.162 13.838 16.412C14.2 16.725 14.512 17.325 14.512 18.262C14.512 19.6 14.5 20.675 14.5 21.012C14.5 21.275 14.688 21.588 15.188 21.488C19.138 20.162 22 16.412 22 12C22 6.475 17.525 2 12 2Z"
          />
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 3H12V9H9C7.34 9 6 7.66 6 6C6 4.34 7.34 3 9 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M12 3H15C16.66 3 18 4.34 18 6C18 7.66 16.66 9 15 9H12V3Z"
            stroke="#F4E000"
            strokeWidth="1.8"
          />
          <path
            d="M9 9H12V15H9C7.34 15 6 13.66 6 12C6 10.34 7.34 9 9 9Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M9 15H12V18C12 19.66 10.66 21 9 21C7.34 21 6 19.66 6 18C6 16.34 7.34 15 9 15Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="15" cy="12" r="3" stroke="#F4E000" strokeWidth="1.8" />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.5 3L21 4.8V19.2L17.5 21L8.5 13.8L4.8 16.6L3 15.5V8.5L4.8 7.4L8.5 10.2L17.5 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M16.5 7.5V16.5L11 12L16.5 7.5Z" fill="#F4E000" />
        </svg>
      );
    case "antigravity":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 19L12 4L19 19"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 15.5C10.5 12.5 13.5 12.5 16.5 15.5"
            stroke="#F4E000"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="4" r="1.6" fill="#F4E000" />
        </svg>
      );
    case "powershell":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 5H21L18.5 19H2L4.5 5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 9L11.5 12L7.5 15M12 15.5H15.5"
            stroke="#F4E000"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bash":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M7 9.5L10.5 12L7 14.5M12.5 15H17"
            stroke="#F4E000"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ollama":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 18V11C7 8.2 9.2 6 12 6C14.8 6 17 8.2 17 11V18"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M8.5 6.8L7.2 3.5L10 5.5M15.5 6.8L16.8 3.5L14 5.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10.2" cy="11.2" r="1" fill="#F4E000" />
          <circle cx="13.8" cy="11.2" r="1" fill="#F4E000" />
          <path
            d="M10.5 14.2C11.3 14.9 12.7 14.9 13.5 14.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "genai":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5L14 9.5L21 11.5L14 13.5L12 20.5L10 13.5L3 11.5L10 9.5L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M19 4L19.6 6L21.5 6.6L19.6 7.2L19 9.2L18.4 7.2L16.5 6.6L18.4 6L19 4Z"
            fill="#F4E000"
          />
        </svg>
      );
  }
}
