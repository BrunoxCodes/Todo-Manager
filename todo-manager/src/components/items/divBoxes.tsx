interface divProps{
    children: React.ReactNode
}

export default function Divboxes({ children }: divProps) {
  return (
    <div className="flex justify-between items-center py-1 px-4 border border-[#ccc] rounded-[10px] gap-4 p-10 w-[clamp(2rem,500px,50rem)]">
        {children}
    </div>
  );
};