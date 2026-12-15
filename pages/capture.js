import { useState } from 'react';

export default function Home() {

  const [image, setImage] = useState('');

  async function capture() {
    setImage(await window.electronAPI.captureScreen());
  }

  return (
    <>
      <button className="btn btn-small" onClick={capture}>Capture Screen</button>
      {image && <img src={image} width="800" alt="Captured screen" />}
    </>
  );
}