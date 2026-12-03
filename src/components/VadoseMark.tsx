interface Props {
  className?: string;
}

export default function VadoseMark({ className }: Props) {
  return (
    <svg
      className={className}
      width={30}
      height={26}
      viewBox="6.752 9.502 28.928 25.18"
      fill="none"
      stroke="currentColor"
      strokeWidth={4.57}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="9.037" y1="11.787" x2="16.21" y2="23.798" />
      <line x1="33.395" y1="12.075" x2="21.497" y2="32.397" />
    </svg>
  );
}
