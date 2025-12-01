function ProgressBar({ value = 0 }) {
  const safeValue = Math.min(100, Math.max(0, value)); // limitar entre 0 y 100

  return (
    <div className="p-1 w-full h-4 bg-white dark:bg-custom-blue-850 rounded-full overflow-hidden">
      <div
        className={`h-full bg-custom-purple-600 rounded-full transition-[width] duration-300 ease`}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

export default ProgressBar;
