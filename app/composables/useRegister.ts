export function useRegister() {
  const visible = useState('register-visible', () => false);

  const openRegister = () => {
    visible.value = true;
  };

  const closeRegister = () => {
    visible.value = false;
  };

  return {
    visible,
    openRegister,
    closeRegister
  };
}
