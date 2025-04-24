"use client"
import React from 'react';
import { useState } from 'react';

import { FileUpload } from '@/components/ui/file-upload';
import { TextHoverEffect } from '@/components/ui/text-hover-effect';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

import { fileUpload } from '@/api/handleFileUpload';

export default function Homepage() {
  const [files, setFiles] = useState<File[]>([]);
  const [description, setDescription] = useState<string>("");
  const [response, setResponse] = useState<string>("");

  const handleFileUpload = async () => {

    if (files.length === 0) {
      alert("Please select files to upload");
      return;
    }
    if (description.length === 0) {
      alert("Please enter a description");
      return;
    }

    // Call the fileUpload function with the selected files and description
    fileUpload(files, description)
      .then((res) => {
        const description = res.results;
        setResponse(description)
      })
      .catch((error) => {
        alert("Error uploading files:" + error);
        console.error("Error uploading files:", error);
      });

    //clean the UI
    setFiles([]);
    setDescription("");
  }

  return(<div className='w-full flex flex-col items-center justify-center'>
    <TextHoverEffect text="How much have i eaten?"/>
    <div className='w-2/3 flex flex-col items-center justify-center space-y-4 '>
      <FileUpload onChange={(files) => {setFiles(files)}}/>
      <Textarea placeholder="This is a salmon filet bought from Rema 1000, Norway" onChange={(e) => {setDescription(e.target.value)}} className=''/>
      <Button onClick={() => {handleFileUpload()}}>Submit</Button>
      <br/>
      <Card response={response}/>
    </div>
  </div>)
}