export function getLocalStorage(key: string) {
  const item = localStorage.getItem(key);

  if (!item) {
    return null;
  }

  const { data, expiry } = JSON.parse(item);

  if (expiry && Date.now() > expiry) {
    localStorage.removeItem(key);
    return null;
  }

  return data;
}

export function setLocalStorage<T>(
  key: string,
  data: T,
  duration: number | null = null,
) {
  localStorage.setItem(
    key,
    JSON.stringify({
      data,
      expiry: duration ? Date.now() + duration : null,
    }),
  );
}
