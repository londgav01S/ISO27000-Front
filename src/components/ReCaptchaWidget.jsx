import React, { useEffect, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import './ReCaptchaWidget.css';

const DEFAULT_TEST_SITE_KEY = '6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI';

const ReCaptchaWidget = ({ onVerify, resetToken = 0, compact = false }) => {
  const captchaRef = useRef(null);
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY || DEFAULT_TEST_SITE_KEY;
  const usingTestKey = !import.meta.env.VITE_RECAPTCHA_SITE_KEY;

  useEffect(() => {
    if (captchaRef.current) {
      captchaRef.current.reset();
    }
    onVerify(false, '');
  }, [resetToken]);

  const handleChange = (token) => {
    onVerify(Boolean(token), token || '');
  };

  const handleExpired = () => {
    onVerify(false, '');
  };

  const handleErrored = () => {
    onVerify(false, '');
  };

  return (
    <div className={`recaptcha-container ${compact ? 'compact' : ''}`}>
      <label className="recaptcha-label">Verificacion anti-bot</label>
      <div className="recaptcha-widget-wrap">
        <ReCAPTCHA
          ref={captchaRef}
          sitekey={siteKey}
          onChange={handleChange}
          onExpired={handleExpired}
          onErrored={handleErrored}
          theme="light"
          size="normal"
        />
      </div>
      {usingTestKey && (
        <p className="recaptcha-note">
          Usando clave de prueba de Google reCAPTCHA. Configura VITE_RECAPTCHA_SITE_KEY para produccion.
        </p>
      )}
    </div>
  );
};

export default ReCaptchaWidget;