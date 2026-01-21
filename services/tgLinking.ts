import { Alert, Linking } from 'react-native';

const getTelegramUrls = (link: string) => {
  const trimmed = link.trim();

  if (trimmed.startsWith('tg://')) {
    return { tgUrl: trimmed, fallbackUrl: trimmed };
  }

  const match = trimmed.match(/t\.me\/(.+)$/i);
  if (match && match[1]) {
    const path = match[1].replace(/^https?:\/\//i, '');
    if (path.startsWith('+')) {
      const invite = path.slice(1);
      return {
        tgUrl: `tg://join?invite=${encodeURIComponent(invite)}`,
        fallbackUrl: `https://t.me/+${invite}`,
      };
    }

    if (path.startsWith('joinchat/')) {
      const invite = path.replace('joinchat/', '');
      return {
        tgUrl: `tg://join?invite=${encodeURIComponent(invite)}`,
        fallbackUrl: `https://t.me/joinchat/${invite}`,
      };
    }

    const domain = path.split('?')[0];
    return {
      tgUrl: `tg://resolve?domain=${encodeURIComponent(domain)}`,
      fallbackUrl: `https://t.me/${domain}`,
    };
  }

  return { tgUrl: trimmed, fallbackUrl: trimmed };
};

export const openTelegram = async (link: string) => {
  const { tgUrl, fallbackUrl } = getTelegramUrls(link);

  try {
    const canOpenTelegram = await Linking.canOpenURL(tgUrl);
    if (canOpenTelegram) {
      await Linking.openURL(tgUrl);
      return;
    }

    const canOpenFallback = await Linking.canOpenURL(fallbackUrl);
    if (!canOpenFallback) {
      throw new Error('No handler for Telegram link');
    }

    await Linking.openURL(fallbackUrl);
  } catch (error) {
    Alert.alert('Unable to open Telegram', 'Please install Telegram or try again later.');
  }
};
