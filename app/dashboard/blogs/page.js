'use client';
import { API_BASE_URL } from '@/lib/config';
import { useState } from 'react';
import { useDashboardList } from '@/hooks/useDashboardList';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/Button';
import Tabs from '@/components/Tabs';
import DataStatus from '@/components/DataStatus';
import Pagination from '@/components/Pagination';
import 'moment/locale/zh-tw';
import clsx from 'clsx';
import tableStyles from '@/styles/table.module.css';
import styles from './index.module.css';
import { ImSpinner8 } from 'react-icons/im';
import { notifyRequest } from '@/lib/notifyRequest';
import axios from 'axios';
import { useCurrentUser } from '@/hooks/useCurrentUser';

const Loading = ({ content }) => {
  return (
    <div className={styles.loading}>
      <div className={styles.spinner}>
        <ImSpinner8 />
      </div>
      {content && <div>{content}</div>}
    </div>
  );
};

export default function Blogs() {
  const userData = useCurrentUser();

  const router = useRouter();
  const searchParams = useSearchParams();

  const activeTab = searchParams.get('type') === 'draft' ? 'draft' : 'published';

  const tabs = [
    {
      id: 1,
      name: '已發佈',
      value: 'published',
    },
    {
      id: 2,
      name: '草稿',
      value: 'draft',
    },
  ];

  const handleTabsClick = (value) => {
    router.push(`/dashboard/blogs?type=${value}`);
  };

  const [page, setPage] = useState(1);
  const { data: articleData, total, page: currentPage, isLoading, error, refresh } =
    useDashboardList(activeTab, userData?.token, page);

  const [loading, setLoading] = useState(true);
  const handleImageLoad = () => setLoading(false);

  const handleDelete = async (articleId) => {
    const res = await notifyRequest(
      axios.delete(`${API_BASE_URL}/api/blog/${articleId}`, {
        headers: {
          Authorization: userData.token,
        },
      }),
      '部落格刪除中',
    );
    if (!res) return;
    refresh();
  };

  return (
    <>
      <h1 className={styles.title}>部落格管理</h1>
      <div className={styles.tabs}>
        <Tabs tabs={tabs} handleClick={handleTabsClick} activeTab={activeTab} />
      </div>
      <div className={styles.wrapper}>
        {
          error ? (
            <DataStatus type="error" content={error} />
          ) : isLoading ? (
            <DataStatus type="loading" content="正在獲取部落格列表" />
          ) : articleData.length === 0 ? (
            <DataStatus type="empty" content="暫無部落格" />
          ) : (
            <>
              <div className={tableStyles.wrapper}>
                <div className={tableStyles.table}>
                  <div className={tableStyles.thead}>
                    <div className={tableStyles.tr}>
                      <div className={clsx(tableStyles.th, tableStyles.fit)} data-desktop>縮圖</div>
                      <div className={tableStyles.th}>標題</div>
                      {
                        activeTab === 'published' && (
                          <div className={clsx(tableStyles.th, tableStyles.alignRight)}>瀏覽數</div>
                        )
                      }
                      <div className={clsx(tableStyles.th, tableStyles.fit, tableStyles.alignRight)}>動作</div>
                    </div>
                  </div>
                  {
                    articleData.map((article) => {
                      return (
                        <div key={article._id} className={tableStyles.tbody}>
                          <div className={tableStyles.tr}>
                            <div className={clsx(tableStyles.td, tableStyles.fit)} data-desktop>
                              <div className={styles.thumbnail}>
                                {loading && <Loading />}
                                <Image
                                  src={`${API_BASE_URL}${article.cover}`}
                                  alt={article.title}
                                  width={200}
                                  height={150}
                                  onLoad={handleImageLoad}
                                  unoptimized
                                />
                              </div>
                            </div>
                            <div className={tableStyles.td}><Link href={`/article/${article._id}`} className={styles.link}>{article.title}</Link></div>
                            {
                              !article.isDraft && (
                                <div className={clsx(tableStyles.td, tableStyles.mono, tableStyles.alignRight)}>{new Intl.NumberFormat().format(article.views)}</div>
                              )
                            }
                            <div className={clsx(tableStyles.td, tableStyles.fit)}>
                              <div className={tableStyles.actions}>
                                <Button
                                  isNextLink={`/publish/edit/${article._id}`}
                                  isTextType={true}
                                  className={tableStyles.primary}
                                >
                                  編輯
                                </Button>
                                <Button
                                  isTextType={true}
                                  onClick={() => {
                                    handleDelete(article._id);
                                  }}
                                  className={tableStyles.warning}
                                >
                                  刪除
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })
                  }
                </div>
              </div>
              <Pagination total={total} current={currentPage} handlePageChange={setPage} />
            </>
          )
        }
      </div>
    </>
  );
}
