'use client';
import { API_BASE_URL } from '@/lib/config';
import { useState } from 'react';
import { useDashboardList } from '@/hooks/useDashboardList';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/Button';
import Tabs from '@/components/Tabs';
import DataStatus from '@/components/DataStatus';
import Pagination from '@/components/Pagination';
import moment from 'moment';
import 'moment/locale/zh-tw';
import clsx from 'clsx';
import styles from './index.module.css';
import { MdChat } from 'react-icons/md';
import { RiHeart3Fill } from 'react-icons/ri';
import { notifyRequest } from '@/lib/notifyRequest';
import axios from 'axios';
import { useCurrentUser } from '@/hooks/useCurrentUser';

export default function Notifications() {
  const userData = useCurrentUser();

  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    {
      id: 1,
      name: '全部',
      value: 'all',
    },
    {
      id: 2,
      name: '已讀',
      value: 'read',
    },
    {
      id: 3,
      name: '未讀',
      value: 'unread',
    },
  ];

  const handleTabsClick = (value) => {
    setActiveTab(value);
  };

  const [page, setPage] = useState(1);
  const { data: notiData, total, page: currentPage, isLoading, error, refresh } =
    useDashboardList(`noti?type=${encodeURIComponent(activeTab)}`, userData?.token, page);

  const handleMarkAllAsRead = async () => {
    if (!userData?.token) return;
    const res = await notifyRequest(
      axios.patch(`${API_BASE_URL}/api/blog/noti`, null, {
        headers: {
          Authorization: userData.token,
        },
      }),
      '正在標記已讀',
    );
    if (!res) return;
    if (page === 1) refresh();
    else setPage(1);
  };

  return (
    <>
      <h1 className={styles.title}>通知中心</h1>
      <div className={styles.tabs}>
        <Tabs tabs={tabs} handleClick={handleTabsClick} activeTab={activeTab} />
        <Button
          isTextType={true}
          onClick={handleMarkAllAsRead}
          className={styles.markAllAsReadBtn}
        >
          全部已讀
        </Button>
      </div>
      <div className={styles.wrapper}>
        {
          error ? (
            <DataStatus type="error" content={error} />
          ) : isLoading ? (
            <DataStatus type="loading" content="正在獲取通知" />
          ) : notiData.length === 0 ? (
            <DataStatus type="empty" content="暫無通知" />
          ) : (
            <>
              <div className={styles.notis}>
                {
                  notiData.map((noti) => {
                    return (
                      <Link href={`/article/${noti.articleId}`} key={noti._id} className={styles.noti}>
                        <div className={clsx(styles.status, {[styles.read]: noti.hasRead, [styles.unread]: !noti.hasRead})}></div>
                        <div className={styles.type}>
                          {
                            noti.type === 'comment' && (
                              <MdChat />
                            )
                          }
                          {
                            noti.type === 'like' && (
                              <RiHeart3Fill />
                            )
                          }
                        </div>
                        <div className={styles.avatar}>
                          <Image
                            src={`${API_BASE_URL}${noti.avatar}`}
                            alt={noti.from}
                            width={80}
                            height={80}
                            unoptimized
                          />
                        </div>
                        <div className={styles.content}>
                          <h4 className={styles.subject}>{noti.content}</h4>
                          <p className={styles.time}>{moment(noti.createdAt).format('YYYY-MM-DD HH:mm:ss')}</p>
                        </div>
                      </Link>
                    )
                  })
                }
              </div>
              <Pagination total={total} current={currentPage} handlePageChange={setPage} />
            </>
          )
        }
      </div>
    </>
  );
}
