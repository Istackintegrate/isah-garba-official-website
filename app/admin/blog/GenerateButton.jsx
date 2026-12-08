"use client";

import { useFormStatus } from "react-dom";

export default function GenerateButton() {
  const { pending } = useFormStatus();
  return (
    <button className="btn btn-dark" disabled={pending}>
      {pending ? "Writing the draft… (about 30 seconds)" : "Write draft and email it to me"}
    </button>
  );
}
