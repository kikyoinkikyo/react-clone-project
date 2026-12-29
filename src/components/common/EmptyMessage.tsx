type EmptyMessageProps = {
  message: string;
};

function EmptyMessage({ message }: EmptyMessageProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <img
        src="/assets/icons/alert32.svg"
        alt="알림 아이콘"
        className="size-8"
      />
      <p className="leading-none tracking-detail text-detail-text-muted">
        {message}
      </p>
    </div>
  );
}

export default EmptyMessage;
