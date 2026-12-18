'use client';
import { API_BASE_URL } from '@/lib/config';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';
import Input from '@/components/Input';
import pageStyles from '@/styles/page.module.css';
import formStyles from '@/styles/form.module.css';
import styles from './index.module.css';
import { MdRemoveRedEye } from 'react-icons/md';
import { notifyRequest } from '@/lib/notifyRequest';
import axios from 'axios';
import { updateSession } from '@/hooks/useCurrentUser';

export default function Login() {
  const router = useRouter();

  const formRef = useRef(null);
  const [passwordType, setPasswordType] = useState('password');
  const passwordRef = useRef(null);

  const [btnDisabled, setBtnDisabled] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setBtnDisabled(true);
    const formData = new FormData(formRef.current);
    const res = await notifyRequest(
      axios.post(`${API_BASE_URL}/api/blog/login`, formData),
      '登入中',
      '三秒後將前往首頁。',
    );
    setBtnDisabled(false);
    if (!res) return;
    updateSession(res.data);
    setTimeout(() => router.push('/'), 3000);
  };

  const handlePasswordToggle = () => {
    setPasswordType(passwordType === 'password' ? 'text' : 'password');
  };

  return (
    <main className={pageStyles.wrapper}>
      <form method="post" action="" ref={formRef} className={styles.form}>
        <h1>登入</h1>
        <div className={formStyles.field}>
          <div className={formStyles.fieldTitle}>帳號</div>
          <Input
            type="text"
            name="username"
            id="username"
            placeholder="填寫您的帳號"
            size="large"
            flex={true}
            rounded={true}
          />
        </div>
        <div className={formStyles.field}>
          <div className={formStyles.fieldTitle}>密碼</div>
          <Input
            type={passwordType}
            name="password"
            id="password"
            inputRef={passwordRef}
            placeholder="輸入您的密碼"
            size="large"
            flex={true}
            rounded={true}
            right={<MdRemoveRedEye />}
            passWordToggle={handlePasswordToggle}
          />
        </div>
        <p>尚未註冊？請前往<Link href="/register" className="link">註冊</Link>！</p>
        <div className={formStyles.actions}>
          <Button
            color="primary"
            content={btnDisabled ? "登入中" : "登入"}
            size="large"
            width="relaxed"
            onClick={handleLogin}
            disabled={btnDisabled}
          />
          <Button
            color="secondary2"
            content="重設"
            type="reset"
            size="large"
            width="relaxed"
          />
        </div>
      </form>
    </main>
  )
}
