import { describe, expect, it, vi } from 'vitest';
import { toast } from '@/components/ui/toast';
import { notifyRequest } from '@/lib/notifyRequest';

vi.mock('@/components/ui/toast', () => ({
  toast: { promise: vi.fn((request) => request) },
}));

describe('notifyRequest', () => {
  it('keeps the confirmed response and describes the next action', async () => {
    const response = { status: 200, data: { message: '登入成功' } };
    const result = await notifyRequest(Promise.resolve(response), '登入中', '即將前往首頁');
    const options = toast.promise.mock.lastCall[1];
    expect(options.loading.title).toBe('登入中');
    expect(options.success(result)).toEqual({ title: '登入成功', description: '即將前往首頁' });
    expect(result).toBe(response);
  });

  it('prevents navigation on an unconfirmed response', async () => {
    expect(await notifyRequest(Promise.resolve({ status: 202 }), '儲存中')).toBeNull();
  });

  it('shows a readable failure and stops the success flow', async () => {
    const error = { response: { data: { message: '登入失敗' } } };
    expect(await notifyRequest(Promise.reject(error), '登入中')).toBeNull();
    const options = toast.promise.mock.lastCall[1];
    expect(options.error(error).description).toBe('登入失敗');
    expect(options.error({}).description).toBe('請稍後再試。');
  });
});
