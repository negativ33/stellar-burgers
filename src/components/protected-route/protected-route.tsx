import { ReactElement, useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from '../../services/store';
import { selectAuthChecked, selectIsAuth } from '../../services/selectors/auth';
import { fetchUser } from '../../services/slices/auth/auth';

type TProtectedRouteProps = {
  element: ReactElement;
  onlyUnAuth?: boolean;
};

export const ProtectedRoute = ({
  element,
  onlyUnAuth = false
}: TProtectedRouteProps) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const isAuth = useSelector(selectIsAuth);
  const isAuthChecked = useSelector(selectAuthChecked);

  useEffect(() => {
    if (!isAuthChecked) {
      dispatch(fetchUser());
    }
  }, [dispatch, isAuthChecked]);

  if (!isAuthChecked) {
    return null;
  }

  if (!isAuth && !onlyUnAuth) {
    return <Navigate to='/login' replace state={{ from: location }} />;
  }

  if (isAuth && onlyUnAuth) {
    const from = (location.state as { from?: Location })?.from || '/';
    return <Navigate to={from} replace />;
  }

  return element;
};
