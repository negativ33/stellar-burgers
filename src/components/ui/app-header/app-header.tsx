import React, { FC } from 'react';
import clsx from 'clsx';
import styles from './app-header.module.css';
import { TAppHeaderUIProps } from './type';
import {
  BurgerIcon,
  ListIcon,
  Logo,
  ProfileIcon
} from '@zlden/react-developer-burger-ui-components';
import { NavLink } from 'react-router-dom';

export const AppHeaderUI: FC<TAppHeaderUIProps> = ({ userName, pathname }) => (
  <header className={styles.header}>
    <nav className={clsx(styles.menu, 'p-4')}>
      <div className={styles.menu_part_left}>
        <NavLink
          to='/'
          className={({ isActive }) =>
            clsx(
              styles.link,
              'text',
              'text_type_main-default',
              'mr-10',
              isActive && styles.link_active
            )
          }
          end
        >
          <BurgerIcon type={pathname === '/' ? 'primary' : 'secondary'} />
          <p className='text text_type_main-default ml-2'>Конструктор</p>
        </NavLink>
        <NavLink
          to='/feed'
          className={({ isActive }) =>
            clsx(
              styles.link,
              'text',
              'text_type_main-default',
              isActive && styles.link_active
            )
          }
        >
          <ListIcon
            type={pathname.startsWith('/feed') ? 'primary' : 'secondary'}
          />
          <p className='text text_type_main-default ml-2'>Лента заказов</p>
        </NavLink>
      </div>
      <div className={styles.logo}>
        <Logo className='' />
      </div>
      <div className={styles.link_position_last}>
        <NavLink
          to='/profile'
          className={({ isActive }) =>
            clsx(
              styles.link,
              'text',
              'text_type_main-default',
              isActive && styles.link_active
            )
          }
        >
          <ProfileIcon
            type={pathname.startsWith('/profile') ? 'primary' : 'secondary'}
          />
          <p className='text text_type_main-default ml-2'>
            {userName || 'Личный кабинет'}
          </p>
        </NavLink>
      </div>
    </nav>
  </header>
);
