interface ButtonProps {
  name: string;
  type: string;
  onClick: () => void;
}

const Button = ({ name, type, onClick }: ButtonProps) => {
  const buttonType = `btn btn-${type}`;

  return (
    <div>
      <button className={buttonType} onClick={onClick}>
        {name}
      </button>
    </div>
  );
};

export default Button;
