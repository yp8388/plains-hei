#!/usr/bin/env node

const { Command } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const figlet = require('figlet');
const dotenv = require('dotenv');
const { init, createNote, listNotes, updateNote, deleteNote, syncWithGitHub } = require('./src/core');
const { setupGitHub } = require('./src/github');

dotenv.config();

const program = new Command();

// 显示欢迎信息
function showWelcome() {
  console.log(chalk.cyan(figlet.textSync('plains-hei', { horizontalLayout: 'full' })));
  console.log(chalk.green('GitHub项目会议纪要生成器\n'));
}

// 初始化命令
program
  .command('init')
  .description('初始化plains-hei配置')
  .action(async () => {
    showWelcome();
    await init();
  });

// 创建会议纪要命令
program
  .command('create')
  .description('创建新会议纪要')
  .action(async () => {
    showWelcome();
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'title',
        message: '会议标题:',
        validate: input => input ? true : '请输入会议标题'
      },
      {
        type: 'input',
        name: 'date',
        message: '会议日期 (YYYY-MM-DD):',
        default: new Date().toISOString().split('T')[0]
      },
      {
        type: 'input',
        name: 'attendees',
        message: '参会人员 (用逗号分隔):'
      },
      {
        type: 'input',
        name: 'agenda',
        message: '会议议程:'
      },
      {
        type: 'input',
        name: 'discussions',
        message: '会议讨论:'
      },
      {
        type: 'input',
        name: 'decisions',
        message: '会议决策:'
      },
      {
        type: 'input',
        name: 'actionItems',
        message: '行动事项:'
      }
    ]);
    await createNote(answers);
  });

// 列出会议纪要命令
program
  .command('list')
  .description('列出所有会议纪要')
  .action(async () => {
    showWelcome();
    await listNotes();
  });

// 更新会议纪要命令
program
  .command('update <id>')
  .description('更新会议纪要')
  .action(async (id) => {
    showWelcome();
    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'title',
        message: '会议标题:'
      },
      {
        type: 'input',
        name: 'date',
        message: '会议日期 (YYYY-MM-DD):'
      },
      {
        type: 'input',
        name: 'attendees',
        message: '参会人员 (用逗号分隔):'
      },
      {
        type: 'input',
        name: 'agenda',
        message: '会议议程:'
      },
      {
        type: 'input',
        name: 'discussions',
        message: '会议讨论:'
      },
      {
        type: 'input',
        name: 'decisions',
        message: '会议决策:'
      },
      {
        type: 'input',
        name: 'actionItems',
        message: '行动事项:'
      }
    ]);
    await updateNote(id, answers);
  });

// 删除会议纪要命令
program
  .command('delete <id>')
  .description('删除会议纪要')
  .action(async (id) => {
    showWelcome();
    await deleteNote(id);
  });

// GitHub集成命令
program
  .command('github:setup')
  .description('设置GitHub集成')
  .action(async () => {
    showWelcome();
    await setupGitHub();
  });

// 同步到GitHub命令
program
  .command('github:sync')
  .description('同步会议纪要到GitHub')
  .action(async () => {
    showWelcome();
    await syncWithGitHub();
  });

// 帮助信息
program
  .version('1.0.0')
  .description('GitHub项目会议纪要生成器');

// 解析命令行参数
program.parse(process.argv);

// 如果没有提供命令，显示帮助信息
if (!process.argv.slice(2).length) {
  showWelcome();
  program.outputHelp();
}