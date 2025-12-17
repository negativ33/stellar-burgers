import { FC } from 'react';

import { Button, Input } from '@zlden/react-developer-burger-ui-components';
import clsx from 'clsx';
import styles from './profile.module.css';
import commonStyles from '../common.module.css';

import { ProfileUIProps } from './type';
import { ProfileMenu } from '@components';

export const ProfileUI: FC<ProfileUIProps> = ({
  formValue,
  isFormChanged,
  updateUserError,
  handleSubmit,
  handleCancel,
  handleInputChange
}) => (
  <main className={commonStyles.container}>
    <div className={clsx('mt-30', 'mr-15', styles.menu)}>
      <ProfileMenu />
    </div>
    <form
      className={clsx('mt-30', styles.form, commonStyles.form)}
      onSubmit={handleSubmit}
    >
      <>
        <div className='pb-6'>
          <Input
            type={'text'}
            placeholder={'Имя'}
            onChange={handleInputChange}
            value={formValue.name}
            name={'name'}
            error={false}
            errorText={''}
            size={'default'}
            icon={'EditIcon'}
          />
        </div>
        <div className='pb-6'>
          <Input
            type={'email'}
            placeholder={'Логин'}
            onChange={handleInputChange}
            value={formValue.email}
            name={'email'}
            error={false}
            errorText={''}
            size={'default'}
            icon={'EditIcon'}
          />
        </div>
        <div className='pb-6'>
          <Input
            type={'password'}
            placeholder={'Пароль'}
            onChange={handleInputChange}
            value={formValue.password}
            name={'password'}
            error={false}
            errorText={''}
            size={'default'}
            icon={'EditIcon'}
          />
        </div>
        {updateUserError && (
          <p
            className={clsx(
              styles.error,
              'text',
              'text_type_main-default',
              'pb-6'
            )}
          >
            {updateUserError}
          </p>
        )}
        {isFormChanged && (
          <div className='pb-6'>
            <Button
              htmlType='reset'
              type='secondary'
              size='medium'
              extraClass='mr-6'
              onClick={handleCancel}
            >
              Отменить
            </Button>
            <Button htmlType='submit' type='primary' size='medium'>
              Сохранить
            </Button>
          </div>
        )}
      </>
    </form>
  </main>
);
