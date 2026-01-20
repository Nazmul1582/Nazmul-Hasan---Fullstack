import React, { useEffect, useState, useRef } from 'react';

interface CustomCursorProps {
  theme: 'dark' | 'light';
}

const CustomCursor: React.FC<CustomCursorProps> = ({ theme }) => {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }
      if (outlineRef.current) {
        // Center the outline (40px / 2 = 20px)
        outlineRef.current.style.transform = `translate3d(${clientX - 20}px, ${clientY - 20}px, 0)`;
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.closest('a') || 
        target.closest('button') || 
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA';
      
      setIsHovering(!!isInteractive);
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseEnter = () => setIsHidden(false);
    const onMouseLeave = () => setIsHidden(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  const themeClasses = {
    dot: theme === 'dark' ? 'bg-cyan-400' : 'bg-cyan-600',
    outline: theme === 'dark' ? 'border-cyan-400/50' : 'border-cyan-600/50',
    glow: theme === 'dark' ? 'shadow-[0_0_10px_rgba(34,211,238,0.8)]' : 'shadow-[0_0_10px_rgba(8,145,178,0.4)]'
  };

  return (
    <>
      <div 
        ref={dotRef} 
        className={`cursor-dot z-[9999] ${themeClasses.dot} ${themeClasses.glow} ${isHidden ? 'opacity-0' : 'opacity-100'} ${isClicking ? 'scale-75' : 'scale-100'} transition-opacity duration-300`}
      />
      <div 
        ref={outlineRef} 
        className={`cursor-outline z-[9998] border-2 ${themeClasses.outline} ${isHidden ? 'opacity-0' : 'opacity-100'} ${
          isHovering ? 'scale-[1.8] bg-cyan-500/10' : 'scale-100'
        } ${isClicking ? 'scale-90' : ''} transition-all duration-300 ease-out`}
      />
    </>
  );
};

export default CustomCursor;