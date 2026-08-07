import './PrimaryButton.css';

function PrimaryButton({ children, icon, onClick, type = 'button', className = '' }) {
  return (
    <button className={`primary-button ${className}`.trim()} type={type} onClick={onClick}>
      {icon}
      {children}
    </button>
  );
}

export default PrimaryButton;
