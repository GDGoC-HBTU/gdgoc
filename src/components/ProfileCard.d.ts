export type ProfileCardProps = {
  readonly avatarUrl?: string;
  readonly iconUrl?: string;
  readonly miniAvatarUrl?: string;
  readonly name?: string;
  readonly title?: string;
  readonly handle?: string;
  readonly status?: string;
  readonly statusColor?: string;
  readonly contactText?: string;
  readonly showUserInfo?: boolean;
  readonly onContactClick?: () => void;
  readonly theme?: "dark" | "light";
  readonly backdropColor?: string;
  readonly radius?: number;
  readonly holo?: number;
  readonly glare?: number;
  readonly enableTilt?: boolean;
  readonly tiltStrength?: number;
  readonly parallax?: number;
  readonly enableMobileTilt?: boolean;
  readonly mobileTiltSensitivity?: number;
  readonly className?: string;
};

declare function ProfileCard(props: ProfileCardProps): React.JSX.Element;

export default ProfileCard;
