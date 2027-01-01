import React, { useState } from "react";

const NoteForm = ({ title, subtitle, initialNote, saveLabel, onSave }) => {
  const [note, setnote] = useState(initialNote || "");

  return (
    <>
      <div className="modal-header">
        <div>
          <h1 className="modal-title fs-5" id="noteModalLabel">
            {title}
          </h1>
          {subtitle && <p className="meta">{subtitle}</p>}
        </div>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
          aria-label="Close"
        ></button>
      </div>

      <div className="modal-body">
        <label className="field" style={{ marginBottom: 0 }}>
          <span className="field__label">
            Personal note
            <span className="mono">{note.length}/300</span>
          </span>
          <textarea
            className="input"
            placeholder="e.g. Plant maize on the north plot, bring 3 workers"
            maxLength={300}
            value={note}
            onChange={(e) => setnote(e.target.value)}
          />
          <small className="hint">
            Optional — you can edit it later from Saved dates.
          </small>
        </label>
      </div>

      <div className="modal-footer">
        <button
          type="button"
          className="btn btn-secondary"
          data-bs-dismiss="modal"
        >
          Cancel
        </button>
        <button
          type="button"
          className="btn btn-primary"
          data-bs-dismiss="modal"
          onClick={() => onSave(note.trim())}
        >
          {saveLabel}
        </button>
      </div>
    </>
  );
};

const NoteModal = ({
  formKey,
  title,
  subtitle,
  initialNote,
  saveLabel = "Save",
  onSave,
}) => {
  return (
    <div
      className="modal fade"
      id="noteModal"
      tabIndex="-1"
      aria-labelledby="noteModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <NoteForm
            key={formKey}
            title={title}
            subtitle={subtitle}
            initialNote={initialNote}
            saveLabel={saveLabel}
            onSave={onSave}
          />
        </div>
      </div>
    </div>
  );
};

export default NoteModal;
