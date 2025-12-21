import { FC } from 'react';
import { useLocation } from 'react-router-dom';
import { AppHeaderUI } from '@ui';
import { useSelector } from '../../services/store';
import { selectUser } from '../../services/selectors/auth';

export const AppHeader: FC = () => {
  const { pathname } = useLocation();
  const user = useSelector(selectUser);

  return <AppHeaderUI userName={user?.name || ''} pathname={pathname} />;
};
