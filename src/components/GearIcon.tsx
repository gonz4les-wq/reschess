export default function GearIcon({ size = 17 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path
        d="M12 15.4a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M19.2 13.4a7.6 7.6 0 0 0 0-2.8l1.7-1.3-1.8-3.1-2 .8a7.6 7.6 0 0 0-2.4-1.4L14.4 3h-3.6l-.3 2.6a7.6 7.6 0 0 0-2.4 1.4l-2-.8L4.3 9.3l1.7 1.3a7.6 7.6 0 0 0 0 2.8l-1.7 1.3 1.8 3.1 2-.8a7.6 7.6 0 0 0 2.4 1.4l.3 2.6h3.6l.3-2.6a7.6 7.6 0 0 0 2.4-1.4l2 .8 1.8-3.1-1.7-1.3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}
