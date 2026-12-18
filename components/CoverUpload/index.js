'use client';
import { useState, useEffect } from 'react';
import Img from 'next/image';
import styles from './index.module.css';
import { RiInbox2Line } from 'react-icons/ri';

export default function CoverUpload({ name, id, coverRef, cover, original, upload }) {
  const file = cover?.[0];
  const [preview, setPreview] = useState(null);
  const imgSrc = file && preview?.file === file ? preview.url : original;

  useEffect(() => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreview({ file, url: reader.result });
    reader.readAsDataURL(file);
    return () => {
      reader.onload = null;
      reader.abort();
    };
  }, [file]);

  return (
    <div className={styles.wrapper}>
      <input type="file" name={name} id={id} ref={coverRef} onChange={upload} />
      <label htmlFor={id}>
        {
          imgSrc
            ? <Img src={imgSrc} width={900} height={600} alt="cover" />
            : (
              <>
                <RiInbox2Line />選擇一張封面圖片
              </>
            )
        }
      </label>
    </div>
  );
}