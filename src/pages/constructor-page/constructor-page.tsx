import { useEffect, FC } from 'react';
import { useDispatch, useSelector } from '../../services/store';
import { fetchIngredients } from '../../services/slices/ingredients/ingredients';
import { selectIngredientsLoading } from '../../services/selectors/ingredients';

import clsx from 'clsx';
import styles from './constructor-page.module.css';

import { BurgerIngredients } from '../../components';
import { BurgerConstructor } from '../../components';
import { Preloader } from '../../components/ui';

export const ConstructorPage: FC = () => {
  const dispatch = useDispatch();
  const isIngredientsLoading = useSelector(selectIngredientsLoading);

  useEffect(() => {
    dispatch(fetchIngredients());
  }, [dispatch]);

  return (
    <main className={styles.containerMain}>
      {isIngredientsLoading ? (
        <Preloader />
      ) : (
        <>
          <h1
            className={clsx(
              styles.title,
              'text',
              'text_type_main-large',
              'mt-10',
              'mb-5',
              'pl-5'
            )}
          >
            Соберите бургер
          </h1>
          <div className={clsx(styles.main, 'pl-5', 'pr-5')}>
            <BurgerIngredients />
            <BurgerConstructor />
          </div>
        </>
      )}
    </main>
  );
};
