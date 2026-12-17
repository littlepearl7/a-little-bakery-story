import { reactive } from 'vue';

export const DEFAULT_PROFILE = { surname: '林', givenName: '念', nickname: '念念' };
export function normalizeProfile(value = {}) {
  const surname = String(value.surname || '').trim().slice(0, 4) || '林';
  const givenName = String(value.givenName || '').trim().slice(0, 6) || '念';
  const nickname = String(value.nickname || '').trim().slice(0, 8) || (givenName.length === 1 ? givenName + givenName : givenName);
  return { surname, givenName, nickname };
}
export const profile = reactive({ ...DEFAULT_PROFILE });
export function setDisplayProfile(value) { Object.assign(profile, normalizeProfile(value)); }
export function displayText(value, p = profile) {
  if (typeof value !== 'string') return value;
  const name = p.surname + p.givenName;
  const replacements = {
    '林记烘焙': p.surname + '记烘焙', '林念': name, '林暖': p.surname + '暖',
    '念念': p.nickname, '林老板': p.surname + '老板', '林店长': p.surname + '店长',
    '林总': p.surname + '总', '林老师': p.surname + '老师', '林阿姨': p.surname + '阿姨',
    '林大姐': p.surname + '大姐', '林老太太': p.surname + '老太太', '林家': p.surname + '家',
    '林大忙人': p.surname + '大忙人', '林大掌柜': p.surname + '大掌柜',
    '小念念': p.nickname, '林记': p.surname + '记'
  };
  const re = new RegExp(Object.keys(replacements).sort((a,b) => b.length-a.length).join('|'), 'g');
  return value.replace(re, token => replacements[token]);
}
