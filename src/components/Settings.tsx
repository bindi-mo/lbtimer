// src/components/Settings.tsx
import React, { useState } from 'react';
import { useTimerContext } from '../contexts/TimerContext';
import { calculateSpawnTimes } from '../utils/timeUtils';

const periods = [4, 6, 8, 12]; // hours
const hourOptions = Array.from({ length: 24 }, (_, idx) => idx);
const minuteSecondOptions = Array.from({ length: 60 }, (_, idx) => idx);

const Settings: React.FC = () => {
  const { globalSettings, updateSettings } = useTimerContext();
  const [activeTab, setActiveTab] = useState<'time' | 'notification'>('time');
  const [periodTab, setPeriodTab] = useState(0); // default tab: 4-hour period

  const baseHour = Math.floor(globalSettings.spawnBaseTime / 3600);
  const baseMinute = Math.floor((globalSettings.spawnBaseTime % 3600) / 60);
  const baseSecond = globalSettings.spawnBaseTime % 60;
  const selectedOffset = globalSettings.spawnOffset;

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${String(h).padStart(2, '\u00A0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentTime = baseHour * 3600 + baseMinute * 60 + baseSecond + selectedOffset;
  const displayTime = formatTime(currentTime % (24 * 3600));

  const baseSeconds = baseHour * 3600 + baseMinute * 60 + baseSecond;
  const spawnPatterns = periods.map(p => {
    // 8h uses raw base time; other periods apply offset
    const base = p === 8 ? baseSeconds : (baseSeconds + selectedOffset + 24 * 3600) % (24 * 3600);
    return calculateSpawnTimes(base, p);
  });

  return (
    <div className="p-2 md:p-4">
      {/* Tab navigation */}
      <div className="flex mb-6 border-b">
        <button
          onClick={() => setActiveTab('time')}
          className={activeTab === 'time'
            ? 'px-4 py-2 font-medium text-blue-600 border-b-2 border-blue-600'
            : 'px-4 py-2 font-medium text-gray-500 hover:text-gray-700'
          }
        >
          時刻
        </button>
        <button
          onClick={() => setActiveTab('notification')}
          className={activeTab === 'notification'
            ? 'px-4 py-2 font-medium text-blue-600 border-b-2 border-blue-600'
            : 'px-4 py-2 font-medium text-gray-500 hover:text-gray-700'
          }
        >
          通知
        </button>
      </div>

      {/* Time settings tab */}
      {activeTab === 'time' && (
        <div>
          <div className="mb-4">
            <label className="block mb-2 font-medium">基準時間: (8h)</label>
            <div className="flex items-center gap-2 flex-nowrap">
              <div className="flex items-center gap-1 flex-nowrap shrink min-w-0">
                <select
                  value={baseHour}
                  onChange={(e) => {
                    const nextHour = Number(e.target.value);
                    updateSettings({ spawnBaseTime: nextHour * 3600 + baseMinute * 60 + baseSecond });
                  }}
                  className="border dark:border-slate-600 rounded w-14 h-8 text-center [text-align-last:center] appearance-none bg-transparent px-0"
                >
                  {hourOptions.map((hour) => (
                    <option key={hour} value={hour}>
                      {String(hour).padStart(2, '0')}
                    </option>
                  ))}
                </select>
                <span>:</span>
                <select
                  value={baseMinute}
                  onChange={(e) => {
                    const nextMinute = Number(e.target.value);
                    updateSettings({ spawnBaseTime: baseHour * 3600 + nextMinute * 60 + baseSecond });
                  }}
                  className="border dark:border-slate-600 rounded w-14 h-8 text-center [text-align-last:center] appearance-none bg-transparent px-0"
                >
                  {minuteSecondOptions.map((minute) => (
                    <option key={minute} value={minute}>
                      {String(minute).padStart(2, '0')}
                    </option>
                  ))}
                </select>
                <span>:</span>
                <select
                  value={baseSecond}
                  onChange={(e) => {
                    const nextSecond = Number(e.target.value);
                    updateSettings({ spawnBaseTime: baseHour * 3600 + baseMinute * 60 + nextSecond });
                  }}
                  className="border dark:border-slate-600 rounded w-14 h-8 text-center [text-align-last:center] appearance-none bg-transparent px-0"
                >
                  {minuteSecondOptions.map((second) => (
                    <option key={second} value={second}>
                      {String(second).padStart(2, '0')}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <div className="mb-4">
            <label className="block mb-2 font-medium">オフセット: </label>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value={-4 * 3600}
                  checked={selectedOffset === -4 * 3600}
                  onChange={e => updateSettings({ spawnOffset: parseInt(e.target.value) })}
                  className="mr-2"
                />
                4時間前
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value={0}
                  checked={selectedOffset === 0}
                  onChange={e => updateSettings({ spawnOffset: parseInt(e.target.value) })}
                  className="mr-2"
                />
                なし
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value={4 * 3600}
                  checked={selectedOffset === 4 * 3600}
                  onChange={e => updateSettings({ spawnOffset: parseInt(e.target.value) })}
                  className="mr-2"
                />
                4時間後
              </label>
            </div>
          </div>
          <div className="mb-4">
            <p className="text-sm text-color/35">設定される１２時間周期の時刻: {displayTime}</p>
          </div>

          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2">周期</h3>
            <div className="flex justify-center gap-2 mb-2">
              {periods.map((period, idx) => (
                <button
                  key={period}
                  onClick={() => setPeriodTab(idx)}
                  className={periodTab === idx
                    ? 'p-2 w-[56px] flex items-center justify-center border rounded font-semibold bg-primary text-color-invert'
                    : 'p-2 w-[56px] flex items-center justify-center border rounded font-semibold hover:bg-primary-hover'
                  }
                >
                  {period}h
                </button>
              ))}
            </div>
            <div className="border p-2">
              <ul className="list-disc list-inside ml-4">
                {spawnPatterns[periodTab].map((time, jdx) => (
                  <li key={jdx} className="text-sm/[1.5rem] font-['Outfit']">{formatTime(time)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Notification settings tab */}
      {activeTab === 'notification' && (
        <div>
          <div className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={globalSettings.enableNotifications}
                onChange={(e) => updateSettings({ enableNotifications: e.target.checked })}
                className="mr-2"
              />
              ブラウザ通知を有効にする
            </label>
            <p className="text-sm text-gray-600 mt-1">
              タイマーが設定時間に近づいたときにブラウザ通知を表示します
            </p>
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">通知タイミング</label>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={true} // enabled by default
                  className="mr-2"
                />
                15分前
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={true} // enabled by default
                  className="mr-2"
                />
                5分前
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={true} // enabled by default
                  className="mr-2"
                />
                時間ちょうど
              </label>
            </div>
          </div>

          <div className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={true} // enabled by default
                className="mr-2"
              />
              通知音を有効にする
            </label>
          </div>

          <div className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={false} // disabled by default
                className="mr-2"
              />
              バイブレーションを有効にする（モバイルのみ）
            </label>
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">デフォルトアラーム音</label>
            <select
              value={globalSettings.defaultAlarmType}
              onChange={(e) => updateSettings({ defaultAlarmType: e.target.value })}
              className="p-2 border rounded w-full"
            >
              <option value="beep">ビープ音</option>
              <option value="low">低いビープ音</option>
              <option value="phone">電話音</option>
              <option value="pulse">パルス音</option>
              <option value="ascending">上昇音</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-2 font-medium">テーマ</label>
            <select
              value={globalSettings.theme}
              onChange={(e) => updateSettings({ theme: e.target.value })}
              className="p-2 border rounded w-full"
            >
              <option value="light">ライト</option>
              <option value="dark">ダーク</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;