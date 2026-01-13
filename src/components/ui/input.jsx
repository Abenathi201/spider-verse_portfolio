import React from 'react';

const Input = React.forwardRef(({ className = '', ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={className}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export { Input };
