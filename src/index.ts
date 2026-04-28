import { Users } from './services/users';
import { Logger } from './services/logger';
import { createIoCContainer } from './ioc';

import type IoCContainer from 'ioc-lite';
import type { AppDependencies, User } from './types';

const ioc: IoCContainer<AppDependencies> = createIoCContainer();

const renderUsers = async (usersService: Users) => {
  const users = await usersService.getUsers();
  const listNode = document.getElementById('users-list')!;

  users.forEach((user: User) => {
    const listItemNode = document.createElement('li');

    listItemNode.innerHTML = user.name;
    listNode.appendChild(listItemNode);
  });
};


const app = (usersService: Users) => {
  renderUsers(usersService);
};

window.onload = () => {
  const config = (window as any).__CONFIG__;
   delete (window as any).__CONFIG__;

  ioc.register('apiConfig', config.api);
  const logger = ioc.resolve('logger') as Logger;
  const usersService = ioc.resolve('users') as Users;

  logger.info('Page is loaded.');

  app(usersService);
};