'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './Box.module.css';

interface BoxProps {
  value: number;
  onClick: () => void;
  isLocked: boolean;
}

export default function Box({ value, onClick, isLocked }: BoxProps) {
  const [ripple, setRipple] = useState(false);
  const prevValue = useRef(value);

  // Trigger ripple animation whenever value changes
  useEffect(() => {
    if (prevValue.current !== value) {
      setRipple(true);
      const timer = setTimeout(() => setRipple(false), 350);
      prevValue.current = value;
      return () => clearTimeout(timer);
    }
  }, [value]);

  let className = styles.box;

  if (isLocked) {
    className += ` ${styles.locked}`;
  } else if (value % 2 === 0) {
    className += ` ${styles.even}`;
  } else {
    className += ` ${styles.odd}`;
  }

  if (ripple) {
    className += ` ${styles.ripple}`;
  }

  return (
    <div className={className} onClick={!isLocked ? onClick : undefined}>
      {value}
    </div>
  );
}
