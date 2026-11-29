import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpError, http, isNotFoundError, setTokenProvider } from './httpClient';

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status });
const fetchMock = vi.fn();

const lastCall = () => {
  const [url, init] = fetchMock.mock.calls[0] as [URL, RequestInit];
  return { url: String(url), init };
};

describe('http', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
    setTokenProvider(() => null);
  });
  afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllGlobals();
  });

  it('формує URL і пропускає порожні параметри', async () => {
    fetchMock.mockResolvedValue(json({ ok: true }));
    await http('/products', { params: { limit: 12, skip: 0, q: '', sortBy: undefined, order: null } });
    expect(lastCall().url).toBe('https://dummyjson.com/products?limit=12&skip=0');
  });

  it('надсилає JSON-тіло з Content-Type', async () => {
    fetchMock.mockResolvedValue(json({ id: 1 }));
    await http('/carts/add', { method: 'POST', body: { userId: 1 } });
    const { init } = lastCall();
    expect(init.method).toBe('POST');
    expect(init.body).toBe('{"userId":1}');
    expect(init.headers).toMatchObject({ 'Content-Type': 'application/json' });
  });

  it('додає Bearer-токен лише коли запит просить auth', async () => {
    setTokenProvider(() => 'secret');
    fetchMock.mockImplementation(async () => json({}));

    await http('/public');
    expect(lastCall().init.headers).not.toHaveProperty('Authorization');

    fetchMock.mockClear();
    await http('/private', { auth: true });
    expect(lastCall().init.headers).toMatchObject({ Authorization: 'Bearer secret' });
  });

  it('перетворює помилку API на HttpError із повідомленням сервера', async () => {
    fetchMock.mockResolvedValue(json({ message: 'Invalid credentials' }, 400));
    await expect(http('/auth/login')).rejects.toMatchObject({
      name: 'HttpError',
      status: 400,
      message: 'Invalid credentials',
    });
  });

  it('має запасне повідомлення, коли відповідь не JSON', async () => {
    fetchMock.mockResolvedValue(new Response('oops', { status: 500 }));
    await expect(http('/x')).rejects.toMatchObject({ status: 500, message: 'Помилка запиту (500)' });
  });

  it('мережевий збій дає HttpError зі статусом 0', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(http('/x')).rejects.toMatchObject({ status: 0 });
  });

  it('не маскує скасування запиту', async () => {
    const abort = new DOMException('aborted', 'AbortError');
    fetchMock.mockRejectedValue(abort);
    await expect(http('/x')).rejects.toBe(abort);
  });

  it('isNotFoundError розпізнає лише 404', () => {
    expect(isNotFoundError(new HttpError(404, 'x'))).toBe(true);
    expect(isNotFoundError(new HttpError(500, 'x'))).toBe(false);
    expect(isNotFoundError(new Error('x'))).toBe(false);
  });
});
