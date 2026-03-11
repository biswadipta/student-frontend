import React from "react";
import "./Modal.css";

function Modal({ show, message, type, onClose, onConfirm }) {
  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className={`modal-box ${type}`}>
        <p>{message}</p>

        <div className="modal-buttons">
          {type === "confirm" ? (
            <>
              <button
                className="btn-no"
                onClick={onClose}
              >
                No
              </button>

              <button
                className="btn-yes"
                onClick={onConfirm}
              >
                Yes
              </button>
            </>
          ) : (
            <button
              className="btn-ok"
              onClick={onClose}
            >
              OK
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Modal;