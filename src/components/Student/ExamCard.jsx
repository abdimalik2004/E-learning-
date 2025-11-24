import React from "react";

function ExamCard({ exam }) {
  return (
    <tr className="border-t">
      <td className="p-3">{exam.subject}</td>
      <td className="p-3">{exam.status}</td>
    </tr>
  );
}

export default ExamCard;
