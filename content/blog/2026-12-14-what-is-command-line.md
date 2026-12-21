---
title: "命令行是什么：终端、Shell、和那些神秘的黑窗口"
date: "2026-12-18"
summary: "很多人第一次打开终端就关掉了，因为屏幕上只有一行闪烁的光标，什么都没告诉你。这篇讲清三件常被混着说的事：终端是那个窗口、Shell 是窗口里跑的程序、命令是 Shell 调用的工具。然后用一条 ls -la 把整条链路走一遍，最后说明为什么这些命令名都这么难记。"
tags:
  - "zero-to-tech"
  - "命令行"
  - "Shell"
status: published
lang: zh
englishSummary: "Most people open a terminal once and close it immediately, because all it shows is a blinking cursor. This piece separates three things that get conflated: the terminal is the window, the shell is the program running inside it, and commands are the tools the shell calls. It then traces a single ls -la through the whole chain, and explains why these command names are so hard to remember."
domains: [ai-native]
---

我第一次打开终端是在大学机房，一台装了 Ubuntu 的机器。点开那个黑窗口，屏幕上只有一行 `$` 在闪。

我打了 `hello`，回车，它回我 `command not found`。

然后我就把它关了。

后来才知道，那个窗口本身什么都不做。它只是**一块屏幕加一个键盘**，真正干活的东西藏在它后面。

真正让我理解这层的，是一次我自己写脚本的经历。我写了个 `myscript.sh` 放在桌面，直接打文件名，系统回 `command not found`。我以为是脚本写错了，反复改内容，改了一小时。最后是别人提醒我：**问题不在脚本，在你没告诉 Shell 去哪里找它。** 那一刻我才明白，Shell 和命令是两个独立的东西。

## 一句话总结

> 终端是那个窗口，Shell 是窗口里跑的程序，命令是 Shell 调用的一个个小工具。**你对着窗口打字，Shell 翻译，工具执行。**

## 一、三个常被混着说的东西

![四层结构从上到下：终端负责显示与接收输入，Shell 负责解析你打的字，命令是 Shell 调用的具体工具，内核真正执行读磁盘开进程写屏幕](/images/blog/2026-12-14-what-is-command-line/terminal-shell-layers.png)

**终端（Terminal）** 是那个窗口。它做的事非常少：把键盘输入的字符显示出来，把程序输出的字符画在屏幕上。就这么两件。

**Shell** 是跑在窗口里的一个程序。你打的每一行字，它负责读懂：哪个是命令、哪些是参数、要不要展开通配符。macOS 默认是 `zsh`，Linux 上常见 `bash`。

**命令** 是 Shell 调用的具体工具。`ls`、`cd`、`grep`、`curl`，每一个都是硬盘上一个独立的小可执行文件。它们遵守同一个约定：从标准输入读，往标准输出写。

**内核** 才是真正干活的那一层。读磁盘、开进程、分配内存，都是它在做。Shell 和命令都只是它的调用方。

## 二、一条命令的旅程

拿 `ls -la ~/Documents` 举例，从你按下回车到看到输出，中间发生了这些：

1. **终端**把这一行字符交给 Shell
2. **Shell** 把它拆成三块：命令名 `ls`、参数 `-la`、参数 `~/Documents`
3. **Shell** 发现 `~` 是特殊符号，展开成 `/Users/你的用户名`
4. **Shell** 去 `PATH` 里那些目录找名叫 `ls` 的可执行文件，找到 `/bin/ls`
5. **Shell** 让内核启动一个新进程来跑 `/bin/ls`
6. **内核**读目录内容，把结果写回终端的输出
7. 进程结束，Shell 打印下一个 `$` 等你

这七步里，只有第 4 步是新手最容易卡住的地方——**为什么我打的命令系统找不到？** 答案几乎总是：那个可执行文件不在 `PATH` 里。

### PATH 是什么

`PATH` 是一个用冒号分隔的目录列表。Shell 只会去这些目录里找命令，不会去别的地方。

```bash
echo $PATH
# /usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin
```

所以如果你写了个脚本 `myscript.sh` 放在桌面上，直接打 `myscript.sh` 会报 `command not found`。要么写完整路径 `~/Desktop/myscript.sh`，要么把它的目录加进 `PATH`。

这不是 bug，是设计。**如果 Shell 搜索整个硬盘去找命令，每次执行都要等很久。**

那为什么不用「记住上次跑过的路径」这种更聪明的做法？因为那样行为就不确定了——同一个命令在不同机器上可能指向不同文件，脚本没法复现。**固定搜索路径换来的是一致性**，这个取舍值得。

想验证自己的 `PATH` 有没有配对，最快的办法是：

```bash
which ls        # 应该回 /bin/ls
echo $PATH      # 看有几个目录
```

如果 `which` 什么都没输出，说明这个命令确实不在任何搜索路径里。

## 三、为什么命令名这么难记

因为它们诞生于 1970 年代的打字机终端，那时候每个字符都要占一个物理位置，所以名字都压成了缩写。

| 命令 | 全称 | 干什么 |
|---|---|---|
| `ls` | list | 列出目录内容 |
| `cd` | change directory | 切换目录 |
| `cp` | copy | 复制 |
| `mv` | move | 移动或改名 |
| `rm` | remove | 删除 |
| `mkdir` | make directory | 新建目录 |
| `cat` | concatenate | 输出文件内容 |
| `grep` | global regular expression print | 按模式搜索文本 |

知道全称之后好记很多。`grep` 这个尤其典型——它的名字是 `ed` 编辑器里一条命令的缩写，意思是「全局搜索正则并打印」。

## 四、新手最该先会的十个

不用一次学完，先把这十个练熟，日常 80% 的场景够用。

```bash
pwd                  # 我现在在哪
ls -la               # 这个目录里有什么（含隐藏文件）
cd 目录名             # 进这个目录
cd ..                # 退一级
cd ~                 # 回家目录
cat 文件名            # 看文件内容
less 文件名           # 分页看大文件（q 退出）
mkdir 目录名          # 新建目录
cp 源 目标            # 复制
mv 源 目标            # 移动或改名
```

再补两个查东西的：

```bash
which 命令名          # 这个命令到底是哪个文件
man 命令名            # 看它的说明书（q 退出）
```

`which` 和 `man` 是自救工具。**遇到不认识的命令，先 `man` 一下，比去搜索引擎快。**

## 五、管道：命令行真正的威力

单条命令能做的事有限，但把几条串起来，能力是指数级增长的。

`|` 这个符号叫管道，作用是把左边命令的输出，直接变成右边命令的输入。

```bash
ls -la | grep ".md"
```

意思是：列出所有文件，然后从中筛出名字带 `.md` 的。

```bash
cat access.log | grep "404" | wc -l
```

意思是：读日志，筛出 404 的行，数一下有多少行。

这三段可以一直串下去。**每条命令只干一件小事，但串起来能干很大的事**——这是 Unix 最核心的设计哲学。

## 六、最容易出事的地方

**`rm` 没有回收站。** 删了就是删了，没有撤销。`rm -rf 目录名` 会递归删掉整个目录，一个确认都不问。

我见过有人打 `rm -rf ~/` 的时候多打了一个空格，变成 `rm -rf ~ /`——后果自己想象。

**权限相关的命令要小心。** `sudo` 是「以管理员身份执行」，它不会问你「确定吗」，它只问密码。密码一给，命令立刻执行。

**在错误的目录下执行破坏性命令。** 所以 `pwd` 要养成习惯，尤其在跑 `rm` 或 `mv` 之前。

我自己失败过一次：在项目根目录跑 `rm -rf build`，本意是清构建产物。但那天 `pwd` 显示的是家目录——前一条 `cd` 没生效，我没检查。结果删掉的是 `~/build`，一个跟项目无关的临时目录。**损失不大，但那一刻的冷汗是真的。** 从那以后我给自己定了个规矩：凡是带 `rm -rf` 的命令，先单独跑一次 `pwd`。

## 七、和上一篇的接点

上一篇《认识你的电脑》讲了路径——绝对路径、相对路径、`.` 和 `..`。

那些符号在命令行里才真正发挥作用。你在图形界面里点文件夹，系统替你处理了路径；在命令行里，**路径是你亲手写的**。

所以上一篇是地图，这一篇是走路。

## 能拿走的东西

**终端是窗口，Shell 是翻译，命令是工具。** 三件事，别混着说。

**`command not found` 几乎总是 PATH 问题。** 用 `which` 查，用完整路径跑。

**`|` 是命令行的核心。** 每条命令只干一件小事，串起来才强大。

**`rm` 没有回收站。** 跑之前先 `pwd` 确认自己在哪。

**`man` 比搜索引擎快。** 遇到不认识的命令先看说明书。
