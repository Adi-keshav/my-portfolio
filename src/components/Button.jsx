import './Button.css';

function Button({ children, variant = 'primary', onClick, href, target, rel }) {
  const className = `btn btn-${variant}`;

  if (href) {
    return (
      <a 
        href={href} 
        className={className}
        target={target}
        rel={rel}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
