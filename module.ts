import { module } from '@prisma/composer';
import sublinkService from './service.ts';

export default module('sublink-worker', ({ provision }) => {
  provision(sublinkService);
});