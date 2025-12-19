import React , { useState } from 'react';

export function useShowPassword() {

  const [showPassword , setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword(p => !p);
  }

  return ({showPassword , togglePassword});
}