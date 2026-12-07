import logoSrc from '../assets/logo/gt-logo.png';
import { company } from '../data/company.js';

export default function Logo({ size = 40, withText = true, eager = false }) {
  return (
    <span className="logo">
      <img
        src={logoSrc}
        alt={withText ? '' : `${company.name} logo`}
        width={size}
        height={size}
        decoding="async"
        loading={eager ? 'eager' : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
      />
      {withText && (
        <span className="logo__text">
          <span className="logo__name">{company.name}</span>
          <span className="logo__sub">{company.fullName}</span>
        </span>
      )}
    </span>
  );
}
