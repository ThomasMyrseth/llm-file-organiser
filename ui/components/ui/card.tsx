"use client"
import React from 'react';
import ReactMarkdown from 'react-markdown';

export const Card = ({ response }: {response :string}) => {
    return (<div className="w-full flex flex-col items-center justify-center space-y-4 bg-neutral-200 rounded-2xl p-4 shadow-md mb-10">
      <h3 className="text-lg font-semibold mb-2">Response</h3>
      <div className="flex flex-col border-stone-800 rounded-md p-4 mb-10 w-full">
        <ReactMarkdown>
          {response}
        </ReactMarkdown>
      </div>
    </div>);
  };