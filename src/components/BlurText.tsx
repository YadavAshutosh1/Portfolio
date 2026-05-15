import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: 'word' | 'character';
  direction?: 'top' | 'bottom';
}

const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 100,
  className = '',
  animateBy = 'word',
  direction = 'top',
}) => {
  const elements = animateBy === 'word' ? text.split(' ') : text.split('');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const directionOffset = direction === 'top' ? -20 : 20;

  return (
    <span ref={ref} className={`blur-text ${className}`} style={{ display: 'inline-flex', flexWrap: 'wrap' }}>
      {elements.map((element, index) => (
        <motion.span
          key={index}
          initial={{ filter: 'blur(10px)', opacity: 0, y: directionOffset }}
          animate={isInView ? { filter: 'blur(0px)', opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.8,
            delay: index * (delay / 1000),
            ease: [0.25, 0.1, 0.25, 1],
          }}
          style={{ display: 'inline-block', marginRight: animateBy === 'word' ? '0.25em' : '0' }}
        >
          {element === ' ' ? '\u00A0' : element}
        </motion.span>
      ))}
    </span>
  );
};

export default BlurText;
