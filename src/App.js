import React, { useRef } from "react";

function FocusInput() {
  // Создаем ref
  const inputRef = useRef(null);

  // Функция для установки фокуса
  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <input ref={inputRef} type="text" placeholder="Напиши что-нибудь..." />
      <button onClick={handleFocus} style={{ marginLeft: "10px" }}>
        Установить фокус
      </button>
    </div>
  );
}

export default FocusInput;

