import { useEffect, useState } from 'react';
import { animate } from 'framer-motion';

const formatNumber = (value, decimals, suffix) => {
  const formatted = value.toFixed(decimals);
  return `${decimals === 0 ? Math.round(value) : formatted}${suffix}`;
};

const StatsCounter = ({ target, suffix = '', duration = 2.2, decimals = 0 }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [target, duration]);

  return <span>{formatNumber(value, decimals, suffix)}</span>;
};

export default StatsCounter;
