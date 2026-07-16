const LoadingScreen = () => {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20">
            <div role="status" aria-live="polite">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-background/80 border-t-accent" />
                <span className="sr-only">Loading</span>
            </div>
        </div>
    );
}

export default LoadingScreen;
