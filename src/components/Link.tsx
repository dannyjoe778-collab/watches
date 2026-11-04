import React from 'react';
import { navigateTo } from '../utils/router';

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  replace?: boolean;
  scroll?: boolean;
  className?: string;
  children: React.ReactNode;
  activeClassName?: string;
  isActive?: boolean;
}

export const Link: React.FC<LinkProps> = ({
  href,
  replace = false,
  scroll = true,
  className = '',
  activeClassName = '',
  isActive = false,
  children,
  onClick,
  target,
  ...rest
}) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // If external or custom target or modified click (Cmd, Ctrl, Shift, Alt, middle-click), let default browser behavior occur
    if (
      target === '_blank' ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:')
    ) {
      if (onClick) onClick(e);
      return;
    }

    e.preventDefault();
    if (onClick) onClick(e);
    navigateTo(href, { replace, scroll });
  };

  const combinedClass = `${className} ${isActive ? activeClassName : ''}`.trim();

  return (
    <a
      href={href}
      target={target}
      onClick={handleClick}
      className={combinedClass}
      {...rest}
    >
      {children}
    </a>
  );
};
