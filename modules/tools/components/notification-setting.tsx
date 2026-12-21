"use client";

type NotificationSettingProps = {
  soundOn: boolean;
  onSoundChange: (checked: boolean) => void;
  permission: NotificationPermission | "unsupported";
  onRequestPermission: () => void;
};

export function NotificationSetting({
  soundOn,
  onSoundChange,
  permission,
  onRequestPermission,
}: NotificationSettingProps) {
  return (
    <>
      <h3 className="tool-block-title">提示</h3>
      <label className="tool-switch">
        <input
          checked={soundOn}
          onChange={(event) => onSoundChange(event.target.checked)}
          type="checkbox"
        />
        <span>结束时响一声</span>
      </label>

      {permission === "unsupported" ? (
        <p className="tool-note">当前浏览器不支持桌面通知。</p>
      ) : permission === "granted" ? (
        <p className="tool-note">桌面通知已开启。</p>
      ) : permission === "denied" ? (
        <p className="tool-note">桌面通知已被拒绝，可在浏览器设置里改回来。</p>
      ) : (
        <button className="button secondary" onClick={onRequestPermission} type="button">
          开启桌面通知
        </button>
      )}
    </>
  );
}
