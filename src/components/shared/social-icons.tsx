import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function GitHubIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 2C6.477 2 2 6.586 2 12.253c0 4.537 2.865 8.369 6.839 9.725.5.095.683-.223.683-.496 0-.244-.009-.892-.014-1.751-2.782.62-3.369-1.38-3.369-1.38-.455-1.187-1.11-1.504-1.11-1.504-.908-.638.069-.625.069-.625 1.003.072 1.531 1.06 1.531 1.06.892 1.57 2.341 1.116 2.91.854.091-.666.35-1.117.636-1.374-2.22-.26-4.555-1.143-4.555-5.087 0-1.124.39-2.043 1.029-2.764-.103-.26-.446-1.303.098-2.716 0 0 .84-.277 2.75 1.055A9.28 9.28 0 0 1 12 6.918c.85.004 1.705.118 2.504.346 1.909-1.332 2.747-1.055 2.747-1.055.546 1.413.203 2.456.1 2.716.64.721 1.028 1.64 1.028 2.764 0 3.954-2.339 4.823-4.566 5.078.359.318.678.945.678 1.905 0 1.375-.013 2.483-.013 2.821 0 .276.18.596.688.494C19.138 20.617 22 16.787 22 12.253 22 6.586 17.523 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M20.447 20.452H16.89v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.348V9h3.414v1.561h.047c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.268 2.37 4.268 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.554V9h3.565v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

export function LeetCodeIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 4.818 3.862 5.897 5.897 0 0 0 2.309-.024 5.863 5.863 0 0 0 2.242-1.045l6.326-5.838a1.374 1.374 0 1 0-1.859-2.015L9.932 17.15c-.445.41-.99.697-1.58.832a3.14 3.14 0 0 1-2.568-.507 3.197 3.197 0 0 1-1.127-1.996 3.197 3.197 0 0 1 .494-2.148l3.64-3.896 5.163-5.526A1.374 1.374 0 0 0 13.483 0zm-2.88 7.218a1.374 1.374 0 0 0-.97 2.348l3.87 3.655a1.374 1.374 0 1 0 1.884-2.001l-3.87-3.655a1.374 1.374 0 0 0-.914-.347zM16.14 12.92a1.374 1.374 0 1 0 0 2.748h4.5a1.374 1.374 0 1 0 0-2.748h-4.5z" />
    </svg>
  );
}

export function SocialLinkIcon({
  name,
  className,
}: {
  name: "github" | "linkedin" | "leetcode" | "email";
  className?: string;
}) {
  switch (name) {
    case "github":
      return <GitHubIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "leetcode":
      return <LeetCodeIcon className={className} />;
    default:
      return null;
  }
}
