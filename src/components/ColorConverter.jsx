import React, { useState } from 'react';
import './ColorConverter.css';

const ColorConverter = () => {
  const [hexValue, setHexValue] = useState('');
  const [resultText, setResultText] = useState('Введите HEX‑код (7 символов)');
  const [isError, setIsError] = useState(false);

  // Проверка валидности
  const isValidHex = (hex) => {
    if (hex.length !== 7) return false;
    if (hex[0] !== '#') return false;
    const hexRegex = /^#[0-9A-Fa-f]{6}$/;
    return hexRegex.test(hex);
  };

  // Конвертация
  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `RGB(${r}, ${g}, ${b})`;
  };

  // Обработчик ввода
  const handleInputChange = (e) => {
    const value = e.target.value.trim();
    setHexValue(value);

    if (value === '') { 
    setResultText('Введите HEX‑код (7 символов)'); 
    setIsError(false);
    document.body.style.backgroundColor = ''; 
    return;
  }

    // Проверка на наличие 7 символов
    if (value.length === 7) {
      if (isValidHex(value)) {
        const rgb = hexToRgb(value);
        setResultText(rgb);
        setIsError(false);
        document.body.style.backgroundColor = value;
      } else {
        setResultText('Ошибка');
        setIsError(true);
      }
    }
  };

  return (
    <div className="container">
      <input
        type="text"
        className="input-field"
        value={hexValue}
        onChange={handleInputChange}
        placeholder="#ff5733"
        maxLength="7"
      />
      <div className={`result ${isError ? 'error' : ''}`}>
        {resultText}
      </div>
    </div>
  );
};

export default ColorConverter;