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
import { RiInformationFill } from 'react-icons/ri';
import { notifyRequest } from '@/lib/notifyRequest';
import axios from 'axios';

export default function Register() {
  const router = useRouter();

  const formRef = useRef(null);
  const [passwordType, setPasswordType] = useState('password');
  const passwordRef = useRef(null);

  const [btnDisabled, setBtnDisabled] = useState(false);

  const handleRegister = async (event) => {
    event.preventDefault();
    setBtnDisabled(true);
    const formData = new FormData(formRef.current);
    const res = await notifyRequest(
      axios.post(`${API_BASE_URL}/api/blog/register`, formData),
      '註冊中',
      '三秒後將前往登入頁。',
    );
    setBtnDisabled(false);
    if (!res) return;
    localStorage.setItem('token', JSON.stringify(res.data));
    setTimeout(() => router.push('/login'), 3000);
  };

  const handlePasswordToggle = () => {
    setPasswordType(passwordType === 'password' ? 'text' : 'password');
  };

  return (
    <main className={pageStyles.wrapper}>
      <form method="post" action="" ref={formRef} className={styles.form}>
        <h1>註冊</h1>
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
          <div className={formStyles.fieldTitle} data-optional="選填">信箱</div>
          <Input
            type="email"
            name="email"
            id="email"
            placeholder="填寫您的信箱"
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
        <div className={formStyles.field}>
          <div className={formStyles.fieldTitle}>暱稱</div>
          <Input
            type="text"
            name="nickname"
            id="nickname"
            placeholder="填寫您的暱稱"
            size="large"
            flex={true}
            rounded={true}
          />
          <div className={formStyles.description}>
            <RiInformationFill />
            <div className={formStyles.content}>
              <p>暱稱將作為留言時顯示的名字使用。</p>
            </div>
          </div>
        </div>
        <p>已經有帳號？請前往<Link href="/login" className="link">登入</Link>！</p>
        <div className={formStyles.actions}>
          <Button
            color="primary"
            content={btnDisabled ? "註冊中" : "註冊"}
            size="large"
            width="relaxed"
            onClick={handleRegister}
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
