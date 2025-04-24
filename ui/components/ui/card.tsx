"use client"
export const Card = ({ response }: {response :string}) => {
    return (
      <div className="border rounded-md p-4 bg-gray-100">
        <h3 className="text-lg font-semibold mb-2">Response</h3>
        <p className="text-sm text-gray-700">{response || "No response yet."}</p>
      </div>
    );
  };