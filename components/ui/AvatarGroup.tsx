import Avatar from "./Avatar";

interface AvatarGroupProps {
  avatars: { src?: string; name: string }[];
  max?: number;
}

export default function AvatarGroup({ avatars, max = 3 }: AvatarGroupProps) {
  const visible = avatars.slice(0, max);

  return (
    <>
    <div className="group">
      {visible.map((avatar, index) => (
        <Avatar key={index} src={avatar.src} name={avatar.name} size="small" />
      ))}
    </div>

    <style jsx>{`
        .group {
          display: flex;
          align-items: center;
        }

        .group > *:not(:first-child) {
          margin-left: -8px;
        }
      `}</style>
    </>
  );
}