"use client";

import { useState } from "react";

// Two-step delete: the first tap asks, the second tap deletes for good.
export default function DeleteButton({ id, name, action }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" className="btn btn-sm btn-danger" onClick={() => setAsking(true)}>
        Delete
      </button>
    );
  }
  return (
    <form action={action} className="pdel" role="alertdialog" aria-label={`Confirm deleting ${name}`}>
      <input type="hidden" name="id" value={id} />
      <p>Delete <strong>{name}</strong> for good? They will be removed from the Partners page and this list. This cannot be undone.</p>
      <div>
        <button className="btn btn-sm btn-danger-solid">Yes, delete</button>
        <button type="button" className="btn btn-sm btn-outline" onClick={() => setAsking(false)}>Cancel</button>
      </div>
    </form>
  );
}
