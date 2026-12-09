// "tm." monogram — same artwork as src/app/icon.svg (the browser tab icon).
export default function Logo({ size = 40, className = "" }: { size?: number; className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 64 64"
            width={size}
            height={size}
            aria-hidden
            className={className}
        >
            <circle cx="32" cy="32" r="32" fill="#12121c" />
            <g
                transform="translate(-4 0)"
                fill="none"
                stroke="#fff"
                strokeWidth="4.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M18 18v19q0 6 6 6h1M13 26h10" />
                <path d="M31 43V27M31 32q0-5 5-5t5 5v11M41 32q0-5 5-5t5 5v11" />
            </g>
            <circle cx="54" cy="41" r="3.2" fill="#8b93ff" />
        </svg>
    );
}
