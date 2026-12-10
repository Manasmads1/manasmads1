
const NotFound = () => {
  return (
    <main style={{ width: "100%", height: "100dvh", overflow: "hidden" }}>
      <iframe
        src="/lost-at-sea/"
        title="Lost at Sea — interactive 404 page"
        allow="accelerometer; gyroscope"
        style={{ display: "block", width: "100%", height: "100%", border: 0 }}
      />
    </main>
  );
};

export default NotFound;
