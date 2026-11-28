import node from '@prisma/composer/node';
import { compute } from '@prisma/composer-prisma-cloud';

export default compute({
  name: 'sublink',
  deps: {},
  build: node({
    module: import.meta.url,
    dir: './deploy',
    entry: 'node-server.cjs',
  }),
});