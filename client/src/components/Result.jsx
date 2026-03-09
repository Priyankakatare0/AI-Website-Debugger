import React from "react"

const Result = ({ result }) => {
  return (
    <div className="bg-[#0f172a] border border-gray-700 p-4 rounded mt-4">

      <h3 className="text-lg font-semibold mb-2">
        Analysis Result
      </h3>

      <pre className="text-sm text-gray-300 whitespace-pre-wrap">
        {JSON.stringify(result, null, 2)}
      </pre>

    </div>
  )
}

export default Result