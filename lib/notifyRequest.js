import { toast } from '@/components/ui/toast';

function messageOr(value, fallback) {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

export function notifyRequest(request, loading, description) {
  const confirmed = request.then((response) => {
    if (response.status !== 200) throw new Error(messageOr(response.data?.message, '操作未完成'));
    return response;
  });

  return toast.promise(confirmed, {
    loading: { title: loading },
    success: ({ data }) => ({ title: messageOr(data?.message, '操作完成'), description }),
    error: (error) => ({
      title: '操作失敗',
      description: messageOr(error?.response?.data?.message, messageOr(error?.message, '請稍後再試。')),
    }),
  }).catch(() => null); // 錯誤已由 Toast 顯示，呼叫端只在取得回應時繼續。
}
