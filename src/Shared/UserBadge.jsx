import React, { useEffect, useState } from 'react';
import { Avatar, Stack, Typography } from '@mui/material';

export default function UserBadge({ user, variant = 'dark' }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [user?.photoURL]);

  if (!user) return null;

  const isLightText = variant === 'light';
  const avatarSrc = !imgError && user.photoURL ? user.photoURL : undefined;

  return (
    <Stack direction="row" alignItems="center" spacing={1.25}>
      <Avatar
        src={avatarSrc}
        alt={user.displayName}
        slotProps={{
          img: {
            referrerPolicy: 'no-referrer',
            onError: () => setImgError(true),
          },
        }}
        sx={{
          width: 34,
          height: 34,
          fontSize: '0.85rem',
          bgcolor: isLightText ? 'rgba(255,255,255,0.22)' : 'primary.main',
          color: '#fff',
        }}
      >
        {user.initials}
      </Avatar>
      <Typography
        variant="body2"
        fontWeight={600}
        noWrap
        sx={{ color: isLightText ? '#fff' : 'text.primary' }}
      >
        {user.displayName}
      </Typography>
    </Stack>
  );
}