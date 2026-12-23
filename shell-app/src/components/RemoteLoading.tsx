import styles from './RemoteLoading.module.css';

interface RemoteLoadingProps {
  remoteName: string;
}

export default function RemoteLoading({
  remoteName,
}: RemoteLoadingProps) {
  return (
    <div className={styles.loadingContainer} role="status">
      <div className={styles.spinner} />

      <p>Loading {remoteName}...</p>
    </div>
  );
}
