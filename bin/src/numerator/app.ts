import { Command } from 'commander';
import chalk from 'chalk';

const nextApp = (cmd: Command) => {
  cmd
    .command('next')
    .option('-n, --name <name>', 'Name of the applet')
    .description('Next.js Applet')
    .action((...args) => {
      console.log('args:', args);
      console.log(chalk.cyan('This is Next.js Applet'));
      {
      }
    });
};

export { nextApp };
