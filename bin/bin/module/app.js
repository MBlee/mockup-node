import chalk from 'chalk';
const nextApp = (cmd) => {
    cmd
        .command('next')
        .description('Next.js Applet')
        .action(() => {
        console.log(chalk.cyan('This is Next.js Applet'));
    });
};
export { nextApp };
