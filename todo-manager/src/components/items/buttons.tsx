interface buttonProps{
    children: React.ReactNode,
    disable?: boolean,
    onClick?: () => void,
    className?: string
}

export default function Buttons({ children, disable, onClick, className }: buttonProps) {
  return (
    <button disabled={disable} type="submit" onClick={onClick} className={className}>{children}</button>
  );
};