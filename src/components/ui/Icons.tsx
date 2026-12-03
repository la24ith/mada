type P = { className?: string };
const base = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const ServiceIcon = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case "system":
      return (<svg {...base} className={className}><rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="8" height="6" rx="1.5" /><rect x="13" y="14" width="8" height="6" rx="1.5" /></svg>);
    case "app":
      return (<svg {...base} className={className}><rect x="7" y="2.5" width="10" height="19" rx="2.2" /><path d="M11 18.5h2" /></svg>);
    case "ai":
      return (<svg {...base} className={className}><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /><path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" /></svg>);
    case "automation":
      return (<svg {...base} className={className}><path d="M20 12a8 8 0 1 1-2.3-5.7" /><path d="M20 4v4h-4" /></svg>);
    default:
      return (<svg {...base} className={className}><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7" /><path d="M12 17h.01" /></svg>);
  }
};

export const SunIcon = ({ className }: P) => (<svg {...base} width={20} height={20} className={className}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>);
export const MoonIcon = ({ className }: P) => (<svg {...base} width={20} height={20} className={className}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>);
export const MenuIcon = ({ className }: P) => (<svg {...base} width={24} height={24} className={className}><path d="M4 6h16M4 12h16M4 18h16" /></svg>);
export const CloseIcon = ({ className }: P) => (<svg {...base} width={24} height={24} className={className}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const ArrowIcon = ({ className }: P) => (<svg {...base} width={18} height={18} className={`rtl:rotate-180 ${className ?? ""}`}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const CheckIcon = ({ className }: P) => (<svg {...base} width={18} height={18} className={className}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
