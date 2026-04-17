"use client";

/**
 * AWS-style certification badge SVG components.
 * Each badge uses the official AWS certification color scheme:
 * - Professional: Gold (#C8A951)
 * - Associate: Green (#4CAF50)
 * - Knowledge/Foundational: Blue (#2196F3)
 * - Non-AWS: Teal (#26A69A)
 */

interface BadgeProps {
  className?: string;
}

function BaseBadge({
  className = "",
  color,
  label,
  sublabel,
}: BadgeProps & { color: string; label: string; sublabel?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${label} badge`}
    >
      {/* Outer ring */}
      <circle cx="60" cy="60" r="56" fill="none" stroke={color} strokeWidth="3" opacity="0.3" />
      <circle cx="60" cy="60" r="52" fill="none" stroke={color} strokeWidth="1.5" opacity="0.15" />

      {/* Background */}
      <circle cx="60" cy="60" r="50" fill="#0f172a" />

      {/* Inner accent ring */}
      <circle cx="60" cy="60" r="46" fill="none" stroke={color} strokeWidth="1" opacity="0.4" />

      {/* AWS logo area */}
      <g transform="translate(60, 38)" textAnchor="middle">
        {/* Simplified AWS arrow/smile */}
        <path
          d="M-12,-8 Q0,2 12,-8"
          fill="none"
          stroke="#FF9900"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M6,-6 L12,-8 L10,-2"
          fill="none"
          stroke="#FF9900"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text y="-14" fill="white" fontSize="11" fontWeight="700" fontFamily="system-ui, sans-serif">
          AWS
        </text>
      </g>

      {/* Badge level text */}
      <text
        x="60"
        y="68"
        textAnchor="middle"
        fill={color}
        fontSize="8"
        fontWeight="600"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.5"
      >
        {label.toUpperCase()}
      </text>

      {sublabel && (
        <text
          x="60"
          y="80"
          textAnchor="middle"
          fill={color}
          fontSize="6.5"
          fontWeight="400"
          fontFamily="system-ui, sans-serif"
          opacity="0.8"
        >
          {sublabel}
        </text>
      )}

      {/* Bottom decorative dots */}
      <circle cx="45" cy="92" r="2" fill={color} opacity="0.3" />
      <circle cx="60" cy="95" r="2.5" fill={color} opacity="0.5" />
      <circle cx="75" cy="92" r="2" fill={color} opacity="0.3" />
    </svg>
  );
}

function KnowledgeBadge({
  className = "",
  label,
}: BadgeProps & { label: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${label} badge`}
    >
      {/* Hexagonal style for knowledge badges */}
      <circle cx="60" cy="60" r="56" fill="none" stroke="#2196F3" strokeWidth="2" opacity="0.25" />
      <circle cx="60" cy="60" r="50" fill="#0f172a" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="#2196F3" strokeWidth="1" opacity="0.3" />

      {/* AWS text */}
      <text
        x="60"
        y="36"
        textAnchor="middle"
        fill="white"
        fontSize="11"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
      >
        AWS
      </text>

      {/* Book/knowledge icon */}
      <g transform="translate(60, 56)">
        <rect x="-10" y="-8" width="20" height="16" rx="1" fill="none" stroke="#2196F3" strokeWidth="1.5" />
        <line x1="0" y1="-8" x2="0" y2="8" stroke="#2196F3" strokeWidth="1" />
        <line x1="-6" y1="-3" x2="-2" y2="-3" stroke="#2196F3" strokeWidth="0.8" opacity="0.6" />
        <line x1="-6" y1="0" x2="-2" y2="0" stroke="#2196F3" strokeWidth="0.8" opacity="0.6" />
        <line x1="2" y1="-3" x2="6" y2="-3" stroke="#2196F3" strokeWidth="0.8" opacity="0.6" />
        <line x1="2" y1="0" x2="6" y2="0" stroke="#2196F3" strokeWidth="0.8" opacity="0.6" />
      </g>

      {/* Label */}
      <text
        x="60"
        y="82"
        textAnchor="middle"
        fill="#2196F3"
        fontSize="7"
        fontWeight="600"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.3"
      >
        KNOWLEDGE
      </text>

      <circle cx="45" cy="96" r="1.5" fill="#2196F3" opacity="0.3" />
      <circle cx="60" cy="98" r="2" fill="#2196F3" opacity="0.4" />
      <circle cx="75" cy="96" r="1.5" fill="#2196F3" opacity="0.3" />
    </svg>
  );
}

function NonAwsBadge({
  className = "",
  label,
}: BadgeProps & { label: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${label} badge`}
    >
      <circle cx="60" cy="60" r="56" fill="none" stroke="#26A69A" strokeWidth="2" opacity="0.25" />
      <circle cx="60" cy="60" r="50" fill="#0f172a" />
      <circle cx="60" cy="60" r="46" fill="none" stroke="#26A69A" strokeWidth="1" opacity="0.3" />

      {/* Code/DevOps icon */}
      <g transform="translate(60, 44)">
        <text
          textAnchor="middle"
          fill="#26A69A"
          fontSize="24"
          fontWeight="300"
          fontFamily="monospace"
        >
          {"</>"}
        </text>
      </g>

      <text
        x="60"
        y="72"
        textAnchor="middle"
        fill="white"
        fontSize="8"
        fontWeight="600"
        fontFamily="system-ui, sans-serif"
      >
        CERTIFIED
      </text>

      <text
        x="60"
        y="84"
        textAnchor="middle"
        fill="#26A69A"
        fontSize="6.5"
        fontWeight="400"
        fontFamily="system-ui, sans-serif"
        opacity="0.8"
      >
        {label.toUpperCase()}
      </text>

      <circle cx="45" cy="96" r="1.5" fill="#26A69A" opacity="0.3" />
      <circle cx="60" cy="98" r="2" fill="#26A69A" opacity="0.4" />
      <circle cx="75" cy="96" r="1.5" fill="#26A69A" opacity="0.3" />
    </svg>
  );
}

/**
 * Map certification IDs to their badge components.
 */
export const CERT_BADGE_MAP: Record<string, (props: BadgeProps) => React.ReactNode> = {
  "sa-professional": (props) => (
    <BaseBadge {...props} color="#C8A951" label="Professional" sublabel="Solutions Architect" />
  ),
  "sysops-associate": (props) => (
    <BaseBadge {...props} color="#4CAF50" label="Associate" sublabel="SysOps Admin" />
  ),
  "sa-associate": (props) => (
    <BaseBadge {...props} color="#4CAF50" label="Associate" sublabel="Solutions Architect" />
  ),
  "well-architected": (props) => (
    <BaseBadge {...props} color="#7E57C2" label="Proficient" sublabel="Well-Architected" />
  ),
  "migration-foundations": (props) => (
    <KnowledgeBadge {...props} label="Migration" />
  ),
  "architecting": (props) => (
    <KnowledgeBadge {...props} label="Architecting" />
  ),
  "cloud-essentials": (props) => (
    <KnowledgeBadge {...props} label="Cloud Essentials" />
  ),
  "cloud-quest": (props) => (
    <KnowledgeBadge {...props} label="Cloud Quest" />
  ),
  "dicoding-devops": (props) => (
    <NonAwsBadge {...props} label="DevOps" />
  ),
};

export function getCertBadge(certId: string): ((props: BadgeProps) => React.ReactNode) | null {
  return CERT_BADGE_MAP[certId] ?? null;
}
