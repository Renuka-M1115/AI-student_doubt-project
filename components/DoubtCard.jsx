export default function DoubtCard({ doubt, onResolve }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h4>{doubt.question}</h4>
      <p><b>Subject:</b> {doubt.subject}</p>
      <p><b>Topic:</b> {doubt.topic}</p>

      {doubt.file_url && (
        <a href={doubt.file_url} target="_blank">View File</a>
      )}

      <button onClick={() => onResolve(doubt.id)}>
        Resolve
      </button>
    </div>
  );
}