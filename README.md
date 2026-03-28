# plains-hei

GitHub项目会议纪要生成器

## 功能特点

- ✅ 会议纪要管理：创建、列出、更新、删除会议纪要
- ✅ GitHub集成：同步会议纪要到GitHub Issues
- ✅ 完整的会议信息：包含标题、日期、参会人员、议程、讨论、决策和行动事项
- ✅ 命令行界面：友好的交互式命令行体验
- ✅ 自动生成格式：标准化的会议纪要格式

## 安装

```bash
# 克隆仓库
git clone <repository-url>
cd plains-hei

# 安装依赖
npm install

# 链接为全局命令（可选）
npm link
```

## 使用方法

### 初始化

```bash
plains-hei init
```

### 创建会议纪要

```bash
plains-hei create
```

### 列出会议纪要

```bash
plains-hei list
```

### 更新会议纪要

```bash
plains-hei update <note-id>
```

### 删除会议纪要

```bash
plains-hei delete <note-id>
```

### GitHub集成

#### 设置GitHub集成

```bash
plains-hei github:setup
```

#### 同步会议纪要到GitHub

```bash
plains-hei github:sync
```

## 配置

配置文件位于 `config.json`，包含以下内容：

```json
{
  "github": {
    "token": "YOUR_GITHUB_TOKEN",
    "repo": "YOUR_REPO_NAME",
    "owner": "YOUR_GITHUB_USERNAME"
  },
  "preferences": {
    "defaultTemplate": "default"
  }
}
```

## 项目结构

```
plains-hei/
├── index.js          # 主入口文件
├── package.json      # 项目配置
├── notes.json        # 会议纪要存储
├── config.json       # 配置文件
├── src/
│   ├── core.js       # 核心功能模块
│   └── github.js     # GitHub集成模块
└── test/
    └── core.test.js  # 测试文件
```

## 技术栈

- Node.js
- Commander.js (命令行工具)
- Inquirer.js (交互式命令行)
- Octokit (GitHub API)
- Chalk (终端彩色输出)
- Figlet (ASCII艺术字)

## 贡献

欢迎贡献代码和提出建议！

## 许可证

MIT License