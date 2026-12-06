---
title: "Working with Linux — Expert level"
format: "adaptive-cards-v6"
subject: "Компьютер"
topic: "Работа с Linux"
education_level: "Эксперт"
---
# shell | Command line: bash and text processing
## stdout-redirect | 1
### Skill
sh-streams | Understand standard streams, redirection and pipelines
### Question
In bash, the following command was run:

```bash
ls /etc > list.txt
```

The file list.txt did not exist beforehand. What happened to the command's output?
### Options
a | The normal output of ls was written to list.txt; any error messages would still have appeared in the terminal
b | Both normal output and error messages from ls were written to list.txt
c | The output of ls was passed as input to a program named list.txt
d | The normal output of ls was appended to list.txt; had the file contained data, its previous contents would have been preserved
### Answer
a
### Hint
A program has separate streams for normal output and error messages. Which does `>` affect when no descriptor number precedes it?
### Theory
streams-redirection
### Explanation
The notation `>` list.txt is short for `1>` list.txt. Before starting ls, the shell opens list.txt for writing, creating it or truncating it to zero length, and installs it as descriptor 1, standard output. Descriptor 2, standard error, remains connected to the terminal. Answer: only standard output from ls goes into the file; errors would go to the terminal.
### Errors
b | That would require `>` list.txt `2>&1` or `&>` list.txt. A lone `>` refers only to descriptor 1; errors are written to descriptor 2.
c | Passing one program's output to another program's input uses the pipe operator `|`. After `>`, the shell treats the word as a filename.
d | Appending uses `>>`. A single `>` truncates an existing file to zero length before writing.
### Figures
[]
## word-splitting | 2
### Skill
sh-expansion | Predict bash expansion and quoting results
### Question
The current directory contains only the regular file ‘my file.txt’ and the user has write and search permissions on the directory. Bash uses its default options and IFS; rm is the standard utility, with no alias or function overriding it. These commands are run:

```bash
f="my file.txt"
rm $f
```

What happens?
### Options
a | rm deletes ‘my file.txt’: the entire variable value becomes one argument
b | rm receives two arguments, ‘my’ and ‘file.txt’, and reports that those files do not exist
c | rm receives one argument, the literal string ‘\$f’, and reports that this file does not exist
d | bash reports a syntax error during the assignment because the value contains a space
### Answer
b
### Hint
What does bash do with the result of an unquoted variable expansion?
### Theory
shell-expansion
### Explanation
After parameter expansion, bash performs word splitting: unquoted expansion results are split on IFS characters, by default space, tab and newline. ‘my file.txt’ becomes two words. rm tries to remove my and file.txt, reports an error for each, and leaves ‘my file.txt’ intact. The correct quoted form is `rm "$f"`. Answer: rm receives two arguments and cannot find those files.
### Errors
a | Double quotes would preserve the value as one argument: `rm "$f"`. Without quotes, the expansion result undergoes word splitting.
c | Single quotes or a backslash before the dollar sign suppress expansion. Here, \$f is unquoted and expands.
d | The quoted assignment is valid; its space is part of the value. The problem occurs later when the variable is used without quotes.
### Figures
[]
## grep-count | 2
### Skill
txt-pipeline | Select and explain a pipeline processing lines and fields
### Question
You need the number of lines in app.log that contain the substring ERROR. Which command prints that number?
### Options
a | `grep -v ERROR app.log | wc -l`
b | `grep ERROR app.log | wc -w`
c | `grep ERROR app.log | wc -l`
d | `wc -l app.log | grep ERROR`
### Answer
c
### Hint
Follow the pipeline step by step: what does the first command output, and what does the second count?
### Theory
text-pipelines
### Explanation
grep prints each matching line once, however many matches that line contains. wc -l counts its input lines. Thus the number of lines output by grep is the required count. grep -c ERROR app.log gives the same result. Answer: grep ERROR app.log `|` wc -l.
### Errors
a | The -v option inverts selection, counting lines that do not contain ERROR.
b | wc -w counts words across the matching lines. A line containing several words contributes more than one.
d | wc -l app.log prints a single ‘count filename’ line. grep searches that line, not the log, and will find no ERROR.
### Figures
[]
## redirect-order | 3
### Skill
sh-streams | Understand standard streams, redirection and pipelines
### Question
The command cmd writes data to standard output and messages to standard error. In interactive bash it is started as:

```bash
cmd 2>&1 > out.txt
```

Where do error messages go?
### Options
a | Into out.txt along with normal output
b | Nowhere: 2>&1 without a filename discards standard error
c | Into a file named ‘1’ in the current directory
d | To the terminal, while normal output goes into out.txt
### Answer
d
### Hint
Redirections are processed left to right. What does descriptor 1 refer to when `2>&1` is processed?
### Theory
streams-redirection
### Explanation
`2>&1` duplicates the destination that descriptor 1 refers to at that moment. Initially descriptor 1 refers to the terminal, so descriptor 2 is also connected there. Then `>` out.txt redirects only descriptor 1; descriptor 2 stays on the terminal. To collect both streams in the file, use cmd `>` out.txt `2>&1` instead. Answer: errors go to the terminal and normal output goes into out.txt.
### Errors
a | That happens with the reverse order, `>` out.txt `2>&1`. Here `2>&1` first copies descriptor 1's previous destination, the terminal; subsequently redirecting 1 does not affect 2.
b | `2>&1` duplicates descriptor 1 onto descriptor 2 rather than discarding a stream. Discarding errors uses `2>/dev/null`.
c | The & after `>` denotes a descriptor number rather than a filename. The notation 2`>`1 would create a file named ‘1’.
### Figures
[]
## cut-vs-awk | 3
### Skill
txt-pipeline | Select and explain a pipeline processing lines and fields
### Question
Fields in users.txt are separated by varying numbers of spaces, for example:
alice   42  admin
bob 7   dev
You need the second field of each line: 42 and 7. Which command produces them?
### Options
a | `cut -f2 users.txt`
b | `cut -d' ' -f2 users.txt`
c | `awk '{print $2}' users.txt`
d | `sed 's/ .*//' users.txt`
### Answer
c
### Hint
How does each utility define a field when several delimiters occur consecutively?
### Theory
text-pipelines
### Explanation
With its default field separator, awk splits on runs of spaces and tabs and skips leading whitespace. Therefore \$2 is the second nonempty field: 42 and 7. cut counts each delimiter separately and does not collapse repetitions. Answer: `awk '{print $2}' users.txt`.
### Errors
a | By default cut uses tabs. There are no tabs here, and cut prints lines without its delimiter unchanged, producing the original lines.
b | cut treats every space as a delimiter, creating empty fields between consecutive spaces. The first line's second field is empty; the second line's is 7.
d | This substitution removes everything from the first space to the end, leaving the first field, the name, rather than the second.
### Figures
[]
## uniq-adjacent | 3
### Skill
txt-pipeline | Select and explain a pipeline processing lines and fields
### Question
To find the most frequent IP addresses in a web log where the address is the first field, an administrator runs:

```bash
cut -d' ' -f1 access.log | uniq -c | sort -rn | head
```

The same address appears several times with small counts. Why?
### Options
a | uniq merges only adjacent identical lines, and its input was not sorted
b | `sort -rn compares text, so identical addresses do not merge`
c | head stops the pipeline before uniq can finish counting duplicates
d | `cut extracts the first field incorrectly if later fields contain quotation marks`
### Answer
a
### Hint
What does uniq remember about previously read lines?
### Theory
text-pipelines
### Explanation
uniq compares a line only with the preceding one and merges consecutive duplicates. Interleaved requests from different addresses create many short groups, each with its own count. First sort the lines so equal addresses become adjacent: cut -d' ' -f1 access.log `|` sort `|` uniq -c `|` sort -rn `|` head. Answer: uniq received an unsorted stream.
### Errors
b | The -n option numerically compares the start of each line, the count. Duplicate addresses arose earlier at uniq; sorting neither creates them nor has to merge them.
c | uniq outputs a group after it ends, with the full group's count. head only discards lines beyond the tenth; it does not alter counts.
d | The first field is the address before the first space. Quotation marks later in the line do not affect it.
### Figures
[]
## pipefail | 3
### Skill
sh-exit-status | Interpret exit statuses and set -e behavior in bash scripts
### Question
The script is run as bash script.sh:

```bash
set +o pipefail
set -e
grep foo /nonexistent | sort > result.txt
echo done
```

/nonexistent does not exist. After grep's error message, what does the script print to standard output, and what is its exit status?
### Options
a | Nothing: set -e stops the script after grep fails, with exit status 2
b | The line done, with exit status 0
c | Nothing: the script exits with status 1 because sort received empty input
d | The line done, with exit status 2 preserved from grep
### Answer
b
### Hint
What is a pipeline's exit status when pipefail is disabled?
### Theory
exit-status-errexit
### Explanation
Without pipefail, a pipeline has the exit status of its last command. sort successfully processes empty input and returns 0, so the pipeline succeeds and `set -e` does not trigger. echo prints done, and the script returns its last command's status, 0. With set -o pipefail the pipeline would return grep's status 2 and the script would stop. Answer: done and status 0.
### Errors
a | That is the behavior with set -eo pipefail. Without pipefail, failure of any pipeline command except the last does not affect its status.
c | Empty input is not an error for sort: it produces empty output and exits with status 0.
d | A script's status is that of its last executed command, echo here. Intermediate command statuses do not accumulate.
### Figures
[]
## find-print0 | 4
### Skill
txt-filenames | Pass arbitrary filenames safely between commands
### Question
A directory can contain files with any Linux-valid names, including spaces and newline characters. All files whose names end in .log must be compressed with gzip. Which pipeline handles all such names correctly?
### Options
a | `find . -name '*.log' | xargs gzip`
b | `find . -name '*.log' | xargs -d '\n' gzip`
c | find . -name '*.log' | while read -r f; do gzip "\$f"; done
d | `find . -name '*.log' -print0 | xargs -0 gzip`
### Answer
d
### Hint
Which bytes cannot occur in a Linux filename?
### Theory
safe-filenames
### Explanation
Only / and the null byte are forbidden within a filename. With -print0, find terminates each name with a null byte, and xargs -0 splits only at that byte. Boundaries remain unambiguous with spaces, quotes and newlines. An equally robust alternative without a pipe is find . -name '*.log' -exec gzip {} +. Answer: find . -name '*.log' -print0 `|` xargs -0 gzip.
### Errors
a | By default xargs splits on whitespace and also interprets quotes and backslashes. A name such as ‘a b.log’ becomes two nonexistent arguments.
b | Spaces are now safe, but a newline inside a name still splits it into two arguments.
c | read reads up to a newline, so a name containing one becomes two nonexistent parts. Without IFS=, leading and trailing whitespace is also stripped.
### Figures
[]
## pipe-subshell | 4
### Skill
sh-subshell | Identify the process executing a command component and the state it can change
### Question
The script is run as bash script.sh, using bash 5 with default options:

```bash
count=0
printf 'a\nb\nc\n' | while read -r line; do count=$((count+1)); done
echo "$count"
```

What does the final command print?
### Options
a | 0
b | 1
c | 3
d | An empty line: count becomes undefined
### Answer
a
### Hint
In which process does a while loop to the right of `|` execute?
### Theory
subshells-environment
### Explanation
By default bash executes each pipeline command in a separate subshell. The loop increments its copy of count three times, and that copy disappears when the subshell exits. In the main shell count remains 0. Supply the loop without a pipe, for example done `<` `<`(printf ...), or enable shopt -s lastpipe: in a script with job control disabled, the last pipeline command then runs in the current shell. Answer: 0.
### Errors
b | A value of 1 would mean one iteration in the main shell. There are three iterations, but all modify a subshell's copy.
c | The loop executes three times, but modifies the pipeline subshell's copy of count. The parent shell does not receive that value.
d | count is defined as 0 in the main shell and is unchanged there. A subshell cannot delete its parent's variable.
### Figures
[]
## errexit-function | 5
### Skill
sh-exit-status | Interpret exit statuses and set -e behavior in bash scripts
### Question
The script is run as bash script.sh using bash 5:

```bash
set -e
check() {
  false
  echo "после false"
}
check || echo "проверка не прошла"
echo "конец"
```

What does the script print?
### Options
a | Nothing: it exits at false
b | ‘проверка не прошла’, then ‘конец’
c | ‘после false’, then ‘конец’
d | ‘после false’, ‘проверка не прошла’, then ‘конец’
### Answer
c
### Hint
Consider the context in which the function is called and whether `set -e` applies to commands executed by that call.
### Theory
exit-status-errexit
### Explanation
The command on the left of `||` runs in a context where `set -e` is ignored. The bash documentation extends this to all commands in the called function's body. Thus false does not stop check, echo prints ‘после false’, and the function returns its last command's status, 0. The right-hand side of `||` is skipped; ‘конец’ follows. In practice, `set -e` does not protect functions called as conditions in if or while, after !, or on the left of && or `||`; such functions must check errors explicitly. Answer: ‘после false’, then ‘конец’.
### Errors
a | That would happen if check were called on its own line. On the left of `||`, `set -e` is ignored throughout the call, including its body.
b | The right-hand side of `||` runs only if the function returns nonzero. This function returns 0 from its last command, echo.
d | The `||` branch requires a nonzero function status, but the function's final command succeeds, returning 0.
### Figures
[]
## pipe-basic | 1
### Skill
sh-streams | Understand standard streams, redirection and pipelines
### Question
What does cmd1 | cmd2 do in bash?
### Options
a | Starts cmd2 only if cmd1 succeeds
b | Starts cmd2 after cmd1 finishes, regardless of its result
c | Passes cmd1's standard output to cmd2's standard input
d | Writes cmd1's output to a file named cmd2
### Answer
c
### Hint
Which stream of one command does the vertical bar connect to which stream of the other?
### Theory
streams-redirection
### Explanation
The vertical bar creates a pipeline: the shell connects cmd1's standard output to cmd2's standard input through a kernel pipe, and both commands run concurrently. cmd2 reads data as cmd1 produces it. By default cmd1's standard error is not part of the pipe. Answer: cmd1's output is supplied to cmd2's input.
### Errors
a | Conditional execution on success uses &&. A pipeline starts both commands without waiting for the first command's final status.
b | Sequential execution without a condition uses ; or a newline. Pipeline commands run concurrently and communicate through a pipe.
d | Writing to a file uses `>`. After `|` comes a command to execute, not a filename.
### Figures
[]
## empty-test | 5
### Skill
sh-expansion | Predict bash expansion and quoting results
### Question
The script is run as bash script.sh:

```bash
dir=""
if [ -n $dir ]; then echo "задан"; else echo "пуст"; fi
```

What does it print?
### Options
a | пуст
b | задан
c | The message ‘unary operator expected’, then ‘пуст’
d | Nothing: a syntax error stops the script before if runs
### Answer
b
### Hint
How many arguments does [ receive after expansion of an empty unquoted variable? How does test interpret a one-argument expression?
### Theory
shell-expansion
### Explanation
An unquoted empty expansion produces no word after word splitting, rather than an empty argument. The command becomes [ -n ], with only the argument ‘-n’ before the closing bracket. A one-argument test is true if that argument is a nonempty string. ‘-n’ is nonempty, so the condition is true and ‘задан’ is printed. Quoting, [ -n "\$dir" ], fixes the test; bash also provides [[ -n \$dir ]]. Answer: ‘задан’.
### Errors
a | That would happen with quotes: [ -n "\$dir" ] receives an empty second argument and returns false. Unquoted, the empty value disappears and test sees only ‘-n’.
c | ‘unary operator expected’ occurs when an operator lacks an operand in a multi-argument expression, for example [ \$dir = x ]. A one-argument test evaluates without an error.
d | The line is syntactically valid: [ is an ordinary command whose arguments are checked only when it executes.
### Figures
[]
# files | Files, filesystems and storage
## etc-config | 1
### Skill
fs-layout | Identify the purposes of major Linux directories and virtual filesystems
### Question
In a Linux distribution following the Filesystem Hierarchy Standard (FHS), where are system-wide configuration files, such as SSH server settings, conventionally stored?
### Options
a | /opt
b | /var
c | /etc
d | /usr/share
### Answer
c
### Hint
Separate directory roles: installed programs and shared data, data changing at runtime, add-on packages, and settings specific to a machine.
### Theory
fhs-layout
### Explanation
FHS assigns host-specific configuration to /etc, for example /etc/ssh/sshd_config, /etc/fstab and /etc/hosts. Other directories serve different roles: /var holds changing data such as logs, queues and caches; /usr/share contains architecture-independent program data; /opt holds add-on packages installed as a unit. Answer: /etc.
### Errors
a | /opt is for add-on packages. FHS recommends their host-specific configuration under /etc/opt, rather than /opt.
b | /var holds data that changes during operation: logs, queues, caches and state. Administrator-edited configuration has a different role.
d | /usr/share contains shared program data such as documentation and localization. /usr is intended to be shareable and mountable read-only, so host-specific settings do not belong there.
### Figures
[]
## proc-virtual | 2
### Skill
fs-layout | Identify the purposes of major Linux directories and virtual filesystems
### Question
An administrator notices that ls -l reports size 0 for many /proc files, such as /proc/meminfo, although cat /proc/meminfo prints several dozen lines. Why?
### Options
a | Files in /proc are compressed, and ls reports the compressed representation's size
b | /proc is an ordinary directory on the root filesystem; the kernel periodically rewrites its files and ls catches them while empty
c | These are sparse files: ls -l reports only the space actually used on disk
d | /proc is a virtual filesystem: the kernel generates contents when read, rather than storing them on disk
### Answer
d
### Hint
Where are the data printed by cat /proc/meminfo physically stored?
### Theory
fhs-layout
### Explanation
/proc is the procfs pseudo-filesystem. Its files expose kernel structures: reading /proc/meminfo causes the kernel to generate text from current memory data. No contents are stored beforehand, so the size ls reports for many such files is 0 and does not describe their output length. Answer: a virtual filesystem generates the contents on read.
### Errors
a | There is no compression in /proc; a compressed file would still have a nonzero size. Here the contents are not stored beforehand.
b | /proc is a separately mounted pseudo-filesystem, not data on the root filesystem. Its contents are generated on read, not periodically rewritten.
c | For a sparse file, ls -l reports the full logical size; du shows smaller allocated space. /proc does not store these data on disk at all.
### Figures
[]
## hardlink-rm | 2
### Skill
fs-links | Explain relationships between filenames, inodes and links
### Question
In an empty directory, these commands are run:

```bash
echo hello > a
ln a b
rm a
cat b
```

What does the final command print?
### Options
a | A ‘No such file or directory’ error for b
b | hello
c | An empty line: deleting a makes b empty
d | An error about a broken link pointing to a
### Answer
b
### Hint
How does ln without options differ from ln -s? What exactly does rm remove?
### Theory
inode-links
### Explanation
Without -s, ln creates a hard link: the second directory name b refers to the same inode as a. rm removes one name and decrements the inode's link count. Data are released only after the last name and all open references are gone. After rm a, b still names that inode with its original contents. Answer: hello.
### Errors
a | A symbolic link could produce that error: it stores a path to a, rather than directly naming the inode. A hard link is another complete name for the same file.
c | rm removes a directory entry; it does not erase or truncate data. As long as another name remains, the contents are unchanged.
d | Only a symbolic link created with ln -s can become dangling this way. ln without options created a hard link.
### Figures
[]
## symlink-relative | 3
### Skill
fs-links | Explain relationships between filenames, inodes and links
### Question
A user is in /home/u, which contains data.txt, and runs:

```bash
ln -s data.txt /tmp/link
```

/tmp/data.txt does not exist. The user then runs cat /tmp/link. What happens?
### Options
a | cat prints /home/u/data.txt: the relative target is remembered relative to the directory where ln ran
b | cat reports a missing file: a relative target is resolved from the link's own directory, /tmp
c | ln refuses to create the link because /tmp/data.txt does not exist
d | cat prints the contents because ln -s converts the relative target to /home/u/data.txt
### Answer
b
### Hint
What does a symbolic link actually store, and when is that text resolved into a path?
### Theory
inode-links
### Explanation
A symbolic link stores the target string unchanged, here ‘data.txt’. The kernel resolves it on access; relative targets start from the directory containing the link, not the directory where it was created. /tmp/link therefore targets the nonexistent /tmp/data.txt. Use an absolute target, ln -s /home/u/data.txt /tmp/link, or ln -r to calculate an appropriate relative path. Answer: cat reports that the file is missing.
### Errors
a | The working directory at creation is not saved. The link stores only ‘data.txt’, whose meaning depends on the link's location.
c | A symbolic link may target a nonexistent path; ln -s does not require the target to exist. Creating a dangling link succeeds.
d | ln -s stores the target literally. Only -r recalculates a path, and that path is still relative to the link's directory.
### Figures
[]
## inode-exhaust | 3
### Skill
fs-space | Diagnose causes of filesystem space exhaustion
### Question
An application running as an ordinary user gets ‘No space left on device’ when creating small files in /var/spool/app. df -h reports that this ext4 filesystem is only 40% full. Disk quotas are not configured. Which check is most reasonable first?
### Options
a | df -i: inodes may be exhausted, for example by millions of small files
b | tune2fs -l: the 5% of blocks reserved for root may be exhausted
c | ulimit -f: the process may have exceeded its created-file-size limit
d | free -m: RAM for the page cache may be exhausted
### Answer
a
### Hint
Every file needs more than data blocks. What other filesystem resource does creating a file consume?
### Theory
disk-space-diagnosis
### Explanation
ext4's inode count is established when the filesystem is created. Every file, even an empty one, consumes an inode. Millions of small files may exhaust them, preventing new files despite free blocks and causing ENOSPC, ‘No space left on device’. df -i reports inode usage. Answer: df -i.
### Errors
b | The root reserve matters when ordinary free blocks run out. At 40% usage, enough free blocks remain; the reserve does not prevent creation.
c | Exceeding ulimit -f causes SIGXFSZ or EFBIG, ‘File too large’, while writing a large file, rather than ENOSPC creating small files.
d | Insufficient RAM causes ENOMEM or OOM-killer intervention. ‘No space left on device’ concerns filesystem resources.
### Figures
[]
## deleted-open | 4
### Skill
fs-open-files | Account for an open file referring to its inode rather than its name
### Question
df reports /var as 100% full, while du -xsh /var accounts for only about 40% of its capacity. No other filesystems are mounted beneath /var. The previous day, an administrator used rm to delete a large log to which a running service continues writing. How can space be released without rebooting?
### Options
a | Run sync so the kernel writes the deleted file's freed blocks to disk
b | Run fsck on the mounted filesystem to reclaim ‘lost’ blocks
c | Find the deleted file's descriptor, for example with lsof +L1, and truncate it through /proc/PID/fd/N, or restart the service
d | Create an empty file with the same name: the service switches to it and the old blocks are released
### Answer
c
### Hint
When does the kernel release a file's blocks after its last directory name is removed?
### Theory
open-files-inode, disk-space-diagnosis
### Explanation
rm removed only the name. The service keeps the file open, so its inode and blocks remain allocated: df counts them, whereas du traverses names and cannot see them. Close the descriptor by restarting the service, or truncate through /proc/PID/fd/N, for example : `>` /proc/PID/fd/N. lsof +L1 lists open files with zero links. Answer: find the descriptor and truncate through /proc, or restart the service.
### Errors
a | sync flushes modified data but does not close files. The inode remains referenced while the descriptor is open.
b | Running fsck on a filesystem mounted for writing is unsafe. These blocks are not lost: they belong to an open file.
d | The service's descriptor refers to the old inode, not its name. It will not automatically notice a new file with that name, and old blocks remain allocated.
### Figures
[]
## mv-open-log | 4
### Skill
fs-open-files | Account for an open file referring to its inode rather than its name
### Question
A service holds /data/app.log open for appending. An administrator runs mv /data/app.log /data/old/app.log; both directories are on the same filesystem. The service is not notified. Where do its subsequent writes go?
### Options
a | To a new /data/app.log that the kernel creates on the next write
b | Nowhere: writes fail because the path used to open the file disappeared
c | To the original file that mv copied and deleted; the writes become invisible under any name
d | To /data/old/app.log: the descriptor refers to the inode, and mv only renamed its directory entry
### Answer
d
### Hint
Within one filesystem, does mv change file data or directory entries?
### Theory
open-files-inode
### Explanation
On one filesystem mv uses rename: directory entries change, while the inode and data remain. An open descriptor refers to the inode rather than its path, so the service keeps writing to the same file, now named /data/old/app.log. Log rotation therefore notifies services to reopen after renaming, or uses copytruncate. Answer: subsequent writes go to /data/old/app.log.
### Errors
a | The kernel does not recreate old paths. A new file appears only if the service reopens the path, for example after a signal.
b | The pathname is used during open. Subsequent writes use the descriptor, and renaming does not prevent them.
c | mv copies and removes when moving between filesystems. Both directories here share a filesystem, so it performs a rename.
### Figures
[]
## hidden-under-mount | 5
### Skill
fs-space | Diagnose causes of filesystem space exhaustion
### Question
df reports the root filesystem as 95% full, but du -xsh /, restricted to that filesystem, accounts for about 60%. lsof +L1 finds no deleted open files. Separate filesystems are mounted on /home and /var/lib/data. Which action best locates the unaccounted space without unmounting them?
### Options
a | Bind-mount the root at another directory with mount --bind / /mnt/root, then run du on /mnt/root/home and /mnt/root/var/lib/data
b | Run du without -x to include the contents of /home and /var/lib/data
c | Compare df -i and df -h: inode exhaustion explains the df/du discrepancy
d | Use tune2fs -l to inspect root-reserved blocks: df counts them as used while du does not
### Answer
a
### Hint
Could files exist on the root filesystem that du cannot reach through any currently visible path?
### Theory
disk-space-diagnosis
### Explanation
Files written beneath /home or /var/lib/data before another filesystem was mounted there remain on the root filesystem but become hidden by that mount. df counts their blocks; normal traversal sees the overlying filesystems. A nonrecursive bind mount exposes the original root filesystem without nested mounts, so /mnt/root/home reveals files hidden underneath. Answer: bind-mount root and inspect those directories with du.
### Errors
b | Without -x, du adds data from other mounted filesystems. Those blocks do not belong to root, and hidden underlying files still remain invisible.
c | Inode exhaustion prevents creating files but does not hide allocated blocks from du. It does not explain a block-usage discrepancy.
d | Reserved blocks are not part of df's used column; they reduce available space. They do not explain this discrepancy in used space.
### Figures
[]
## df-basic | 1
### Skill
fs-space | Diagnose causes of filesystem space exhaustion
### Question
Which command reports the size, used space and free space for each mounted filesystem?
### Options
a | `du -sh /`
b | `free -h`
c | `lsblk`
d | `df -h`
### Answer
d
### Hint
Some commands sum files, others query filesystems themselves, and others describe devices or RAM.
### Theory
disk-space-diagnosis
### Explanation
df queries mounted filesystems and reports size, used and available space, percentage used and mount point. -h selects human-readable units. Answer: df -h.
### Errors
a | du traverses files beneath a directory and sums their sizes. It does not report free space or summarize each filesystem.
b | free reports RAM and swap, not disk space.
c | lsblk describes block devices, partitions and their sizes, rather than filesystem usage.
### Figures
[]
## copytruncate-sparse | 5
### Skill
fs-offset-allocation | Predict writes through an open file after its size changes
### Question
A service opened /var/log/app.log for sequential writing without append mode, O_APPEND. logrotate uses copytruncate: it copies the log to app.log.1 and truncates app.log to zero. At rotation, the log was 5 GB. A minute later, ls -l shows app.log slightly larger than 5 GB, but du -h app.log shows only a few megabytes. What happened?
### Options
a | Truncation failed: an open file cannot be truncated, and ls shows its old size
b | The service wrote 5 GB in a minute, but du counts only data already flushed to disk
c | The service continued at its old offset near 5 GB, creating a sparse file with an unallocated hole before that offset
d | After copytruncate, app.log and app.log.1 share blocks, and ls -l shows their combined size
### Answer
c
### Hint
Does truncation change the current offset of an already open file description?
### Theory
open-files-inode
### Explanation
Truncation changed the inode's length but not the kernel open file description's current offset. The non-O_APPEND writer resumed near 5 GB, leaving a hole between zero and the next write. ls -l reports logical length; du reports allocated blocks, so a few megabytes of data can have a logical size above 5 GB. O_APPEND selects the current end before each write; other programs may reopen or adjust their offset themselves. This is no universal safety guarantee for copytruncate: writes may be lost between copying and truncation. Answer: writing at the unchanged offset created a sparse file.
### Errors
a | An open file can be truncated: truncate changes its length independently of open descriptors. The small du result is consistent with released blocks.
b | du reports allocated blocks and ls -l reports logical length. Writing past the new end explains the difference, rather than merely waiting for data to be flushed. The question does not specify a writing rate.
d | copytruncate makes a normal copy of the data; the files are separate. ls -l reports one file's size, not a sum.
### Figures
[]
# perms | Users, permissions and security
## rwx-read | 1
### Skill
pm-basic | Determine file access from ownership, groups and permission bits
### Question
ls -l reports:
-rw-r----- 1 alice devs 120 report.txt
bob belongs to devs; carol does not. None is root and no ACL is set. Which of the three users can read the file?
### Options
a | Only alice
b | alice and bob
c | alice, bob and carol
d | alice and carol: the middle r-- triplet applies to other users
### Answer
b
### Hint
After the file-type character, permissions form three triplets. Who does each triplet represent?
### Theory
unix-permissions
### Explanation
After the type marker -, the triplets are owner rw-, group r-- and others ---. alice owns the file and can read and write. bob belongs to devs and receives group read permission. carol falls into ‘others’, with no permissions. Answer: alice and bob.
### Errors
a | The middle r-- triplet allows members of devs to read; bob is a member.
c | The final --- triplet grants others nothing. carol is neither owner nor a group member, so cannot read.
d | The order is owner, group, others. The middle r-- belongs to devs; others have no permissions.
### Figures
[]
## umask-new | 2
### Skill
pm-basic | Determine file access from ownership, groups and permission bits
### Question
A user runs umask 027, then touch report.txt and mkdir reports, using standard utilities without extra options. Neither object existed, and the current directory has no default ACL. What permissions do they receive?
### Options
a | File 750, directory 750
b | File 027, directory 027
c | File 640, directory 640
d | File 640, directory 750
### Answer
d
### Hint
What modes do programs normally request for a file and a directory before umask clears bits?
### Theory
unix-permissions
### Explanation
umask clears bits from a requested mode rather than directly setting permissions. touch requests 666 and mkdir requests 777. Mask 027 removes group write and all permissions for others: 666 becomes 640, rw-r-----, and 777 becomes 750, rwxr-x---. Answer: file 640, directory 750.
### Errors
a | 750 results from a directory's 777 request. A normal file is requested as 666 without execute bits, yielding 640.
b | umask specifies bits to clear, not the final permissions. Mode 027 would leave the owner unable to access their own file.
c | A directory requests 777, retaining owner and group x. Without x, those users could not even enter it.
### Figures
[]
## sudo-redirect | 2
### Skill
pm-delegation | Select a privilege-delegation method and identify the process receiving it
### Question
A user authorized by sudo to run any command enters:

```bash
sudo echo "nameserver 10.0.0.53" > /etc/resolv.conf
```

and gets ‘Permission denied’. Why?
### Options
a | sudo grants root read access only; writing in /etc requires su
b | sudo cannot run echo because it is a shell builtin
c | The user's unprivileged shell performs > before starting sudo
d | `sudo clears environment variables, so echo loses access to standard output`
### Answer
c
### Hint
Which process opens /etc/resolv.conf for writing, and under which user's credentials?
### Theory
privilege-delegation, streams-redirection
### Explanation
The shell that reads the command processes redirections. Running as the ordinary user, it tries to open /etc/resolv.conf before starting sudo, and the kernel refuses. sudo would elevate only echo, which does not need to open that file itself. Alternatives include echo "nameserver 10.0.0.53" `|` sudo tee /etc/resolv.conf, or executing the whole command through sudo sh -c. Answer: the user's unprivileged shell performs the redirection.
### Errors
a | sudo runs a command with the target user's full credentials, root here, including write privileges. The issue is which process opens the file, not a read-only form of elevation.
b | sudo could run the external /usr/bin/echo. Execution is never reached because the shell fails to open the file first.
d | Clearing the environment does not remove standard output. The shell gets ‘Permission denied’ while opening the file.
### Figures
[]
## dir-x-no-r | 3
### Skill
pm-dir | Determine which operations directory permissions allow
### Question
The directory /srv/d belongs to root and has mode drwx--x--x. It contains report with mode -rw-r--r--. bob is not root; no ACLs are configured on these paths. He knows the filename. Which statement is true?
### Options
a | cat /srv/d/report prints the file, but ls /srv/d reports ‘Permission denied’
b | ls /srv/d lists the files, but cat /srv/d/report reports ‘Permission denied’
c | Both fail: without directory r permission no contained file can be opened
d | Both succeed: the file itself is readable by everyone
### Answer
a
### Hint
A directory is a name-to-inode table. Which permission reads that table, and which searches for a known name?
### Theory
dir-permissions
### Explanation
Directory r permits listing names; x permits traversal and lookup of a known name. bob has only x on /srv/d. ls cannot list names, whereas cat traverses the known path and opens report, whose others r permission allows reading. Answer: cat succeeds and ls fails.
### Errors
b | These roles are reversed: listing needs r, while x allows opening a known name.
c | Accessing a known filename requires directory x, not r. Directory r is needed for listing contents.
d | The file's others r permission cannot grant listing rights on its parent directory. ls needs directory r, which bob lacks.
### Figures
[]
## delete-readonly | 3
### Skill
pm-dir | Determine which operations directory permissions allow
### Question
/srv/work belongs to bob with mode drwxr-xr-x; its parent /srv belongs to root with mode drwxr-xr-x. /srv/work/config belongs to root and has mode -r--r--r--. No sticky bit, ACL or immutable-style attribute is set. bob runs rm -f /srv/work/config. What happens?
### Options
a | ‘Permission denied’: only the file owner or root may delete it
b | The file is removed: deletion changes the directory and depends on directory permissions
c | ‘Permission denied’: deletion requires write permission on the file
d | ‘Permission denied’: write permission on /srv is also required
### Answer
b
### Hint
Does deletion change the file's contents or a different structure?
### Theory
dir-permissions
### Explanation
Deletion removes the name-to-inode entry from the containing directory, rather than changing file contents. It requires w and x on that directory. bob owns /srv/work with rwx, so deletion is allowed. A sticky bit adds ownership restrictions, but none is set here. Answer: the file is removed.
### Errors
a | The file-owner, directory-owner or root restriction applies to sticky directories such as /tmp. This directory is not sticky.
c | File permissions control its contents. Removing its name changes the directory and requires no write permission on the file.
d | Only /srv/work changes, not /srv's entries. Traversing /srv requires x, which bob has.
### Figures
[]
## capabilities | 3
### Skill
pm-delegation | Select a privilege-delegation method and identify the process receiving it
### Question
The service /usr/local/bin/websvc must listen on TCP port 80 while running as the unprivileged user web. Only this program should gain permission to bind below port 1024, without other root privileges. Which method meets the requirement?
### Options
a | Make root own the executable and set its setuid bit with chmod u+s
b | Add web to the sudo group
c | Run sudo -u web /usr/local/bin/websvc
d | setcap cap_net_bind_service=+ep /usr/local/bin/websvc
### Answer
d
### Hint
Linux divides root privileges into individual capabilities. Which one can be attached to this executable?
### Theory
privilege-delegation
### Explanation
Linux separates root privileges into capabilities. CAP_NET_BIND_SERVICE permits binding below port 1024. Applying this file capability with setcap and the e, effective, and p, permitted, flags grants it when the program runs and gives no privilege beyond binding those ports. Answer: setcap cap_net_bind_service=+ep /usr/local/bin/websvc.
### Errors
a | setuid root allows binding but gives the process root's privileges unless it drops them, violating the narrow-grant requirement.
b | sudo-group membership authorizes commands through sudo. It does not automatically give a websvc process running as web any extra privilege.
c | sudo -u web runs the program as unprivileged web, without the required port-80 binding privilege.
### Figures
[]
## setuid-script | 4
### Skill
pm-special | Predict setuid behavior for Linux executable files and scripts
### Question
An administrator creates /usr/local/bin/backup.sh with the first line #!/bin/bash, makes root its owner and runs chmod 4755. bob runs the script, which contains id -u. What does it print on modern Linux?
### Options
a | 0: setuid gives the script its owner's root privileges
b | bob's UID: Linux ignores setuid on interpreter scripts
c | 0, but only if /bin/bash also belongs to root
d | Nothing: the kernel refuses to execute a setuid file that is not ELF
### Answer
b
### Hint
Which program does the kernel actually execute when it encounters #! at the start of a file?
### Theory
special-bits
### Explanation
On encountering #!, the kernel starts /bin/bash and passes it the script's path. execve(2) states that Linux, like most modern UNIX systems, ignores set-user-ID and set-group-ID bits on scripts, preventing races between checking the script and the interpreter reading it. The script therefore runs as bob. Answer: bob's UID.
### Errors
a | setuid works that way for executable ELF files. Linux ignores the bit on #! scripts.
c | The interpreter's ownership does not enable a script's setuid bit. The kernel ignores it regardless of who owns /bin/bash.
d | The script runs normally without a user change: the bit is ignored, rather than execution being refused.
### Figures
[]
## group-relogin | 4
### Skill
pm-credentials | Account for access being determined by the running process credentials
### Question
bob has an existing SSH session. An administrator runs usermod -aG docker bob to grant access to /var/run/docker.sock, whose group is docker and mode is srw-rw----. bob immediately runs docker ps in the same session and receives ‘permission denied’. Why?
### Options
a | The docker daemon must restart to reread /etc/group
b | Sockets check only owner permissions, ignoring group permissions
c | A process's groups are set at login and inherited by children; bob's shell started before the change
d | usermod -aG takes effect only after rebooting the server
### Answer
c
### Hint
Does the kernel obtain a running program's group list from /etc/group or from the process's credentials?
### Theory
privilege-delegation
### Explanation
The kernel checks process credentials: UID, GID and supplementary groups. Login or sshd establishes groups using initgroups, and descendants inherit them. usermod changed /etc/group, but bob's existing shell and its docker child retain the old list without docker. A new login, newgrp docker or sg docker supplies updated groups. Answer: this session still has its old group list.
### Errors
a | The kernel checks socket-file permissions and the client's groups when the client connects. Restarting the daemon does not change bob's session credentials.
b | Filesystem sockets use ordinary permissions: connecting requires write permission, including applicable group permission.
d | A reboot is unnecessary. A fresh login creates processes with the updated group list.
### Figures
[]
## acl-mask | 5
### Skill
pm-acl | Determine effective access with ACL entries
### Question
/srv/acl.txt belongs to root with mode 600. An administrator runs setfacl -m u:bob:rw /srv/acl.txt, after which bob can write. Another administrator then runs chmod 640 /srv/acl.txt. Can bob still write?
### Options
a | Yes: chmod changes only owner/group/others bits and does not affect bob's named ACL entry
b | No: chmod deletes every ACL entry, leaving bob under others ---
c | Yes, but only until the filesystem is remounted and cached ACLs expire
d | No: the middle triplet now sets the ACL mask to r--, limiting bob's effective permission to reading
### Answer
d
### Hint
With an extended ACL, what does the middle triplet displayed by ls -l and changed by chmod represent?
### Theory
posix-acl
### Explanation
Named ACL entries introduce mask, an upper bound for named users, named groups and the owning group. The middle mode triplet represents this mask, so chmod changes it. chmod 640 sets r--. user:bob:rw- remains, but intersecting it with the mask gives r--; getfacl reports #effective:r--. Answer: no, bob can only read.
### Errors
a | With an ACL the middle triplet is its mask, limiting bob's entry. user:bob:rw- remains formally intact but is effective only as r--.
b | chmod changes the mask rather than deleting ACL entries. getfacl still shows user:bob:rw- with effective r--.
c | ACLs reside in inode extended attributes and are checked for access. No cache continues granting old permissions until remount; mask changes take effect immediately.
### Figures
[]
## chmod-x | 1
### Skill
pm-basic | Determine file access from ownership, groups and permission bits
### Question
alice creates deploy.sh starting with #!/bin/bash. ls -l shows:
-rw-r--r-- 1 alice alice 812 deploy.sh
./deploy.sh reports ‘Permission denied’. Which command lets alice run it that way?
### Options
a | `chown alice deploy.sh`
b | `chmod u+w deploy.sh`
c | `chmod u+x deploy.sh`
d | `chmod 400 deploy.sh`
### Answer
c
### Hint
Which permission bit allows execution as a program, and does the owner have it?
### Theory
unix-permissions
### Explanation
Execution by pathname requires x in the applicable permission triplet. alice owns the file and has rw-, without x. chmod u+x adds owner execute permission; ./deploy.sh then runs through the #! interpreter. Without changing mode she could also run bash deploy.sh, executing bash and merely reading the script. Answer: `chmod u+x deploy.sh`.
### Errors
a | alice already owns the file. Assigning the same owner does not change its permissions.
b | alice already has write permission, which does not permit execution. The missing bit is x.
d | 400 leaves owner read only, removes write, and still provides no x.
### Figures
[]
## default-acl-umask | 5
### Skill
pm-acl | Determine effective access with ACL entries
### Question
alice and bob have write and search access to /srv/share. report does not yet exist and no other access restrictions apply. The directory's complete default ACL is:
default:user::rwx
default:group::---
default:group:devs:rwx
default:mask::rwx
default:other::---
alice and bob belong to devs; there are no other named entries. With umask 077, alice creates the file using touch /srv/share/report, requesting mode 0666. Can bob append to report?
### Options
a | No: umask 077 removes every group and others permission from the new file
b | No: only subdirectories inherit default ACLs, not files
c | Yes, but only after alice runs chmod g+w report
d | Yes: a default ACL takes precedence over umask, and the file inherits group:devs write permission
### Answer
d
### Hint
When a parent has a default ACL, what determines a new file's permissions: the process umask or another mechanism?
### Theory
posix-acl, unix-permissions
### Explanation
With a parent default ACL, the new file inherits it as its access ACL instead of applying umask. The requested mode further limits permissions: touch requests 666, reducing the inherited rwx mask to rw-. group:devs:rwx is therefore effective as rw-, allowing bob to write. getfacl shows group:devs:rwx #effective:rw-. Answer: yes.
### Errors
a | umask applies when the parent has no default ACL. Here the inherited ACL determines permissions, restricted by the requested mode.
b | Both files and subdirectories inherit access ACL entries; subdirectories additionally inherit the default ACL itself.
c | No additional chmod is needed: group:devs already grants write within mask rw-. Moreover, chmod g+w would modify the mask, not that named entry.
### Figures
[]
# processes | Processes, signals and resources
## kill-default | 1
### Skill
pr-signals | Choose signals and predict process responses
### Question
Which signal does kill 1234 send when no signal is explicitly specified?
### Options
a | SIGHUP
b | SIGINT
c | SIGKILL
d | SIGTERM
### Answer
d
### Hint
systemd normally sends this same signal first when stopping a service, before stronger measures.
### Theory
signals
### Explanation
Without an explicit signal, kill sends SIGTERM, number 15, requesting termination. A process can catch it, save state, close connections and exit; without a handler it normally terminates. Answer: SIGTERM.
### Errors
a | SIGHUP historically means terminal hangup; daemons often use it to request configuration reload. Send it explicitly with kill -HUP.
b | A terminal sends SIGINT for Ctrl+C. With kill it must be selected explicitly, for example kill -INT.
c | SIGKILL, number 9, cannot be caught and allows no cleanup, so it is not the default. Select it with kill -9 or kill -KILL.
### Figures
[]
## zombie | 2
### Skill
pr-lifecycle | Explain process lifetime: fork, exec, wait and exit
### Question
ps shows Z in a process's STAT column and <defunct> in its command line. What does this mean?
### Options
a | It was stopped with SIGSTOP and is waiting for SIGCONT
b | It is waiting for disk I/O and does not respond to signals
c | It has exited, but its parent has not collected its exit status with wait
d | It is stuck in an infinite loop consuming CPU time
### Answer
c
### Hint
What must remain after a process exits so that its parent can learn how it ended?
### Theory
process-lifecycle
### Explanation
On exit a process releases memory and files, but the kernel retains a process-table record containing its exit status until its parent calls wait. This is a zombie, state Z. It does not execute or consume CPU, and cannot be killed because it is already dead. Its parent reaps it with wait, or an init/reaper after adoption if the parent exits. Answer: the process has exited and its parent has not collected its status.
### Errors
a | A signal-stopped process has state T. It remains alive and can resume with SIGCONT.
b | Uninterruptible waiting, usually for I/O, is state D. Such a process is alive and waiting for a kernel operation.
d | A computing process is runnable, state R. A zombie does not execute or consume CPU.
### Figures
[]
## free-available | 2
### Skill
pr-resources | Interpret CPU load and memory metrics
### Question
On a server with 16 GiB RAM, free -h reports used 3.5 GiB, free 0.3 GiB, buff/cache 12 GiB and available 12 GiB. Swap is unused. A colleague thinks memory is nearly exhausted. Approximately how much can new applications obtain without swapping?
### Options
a | About 0.3 GiB: only the free column is usable
b | About 12 GiB: the kernel reclaims much of the cache on demand, which available estimates
c | Almost none until the cache is manually cleared through /proc/sys/vm/drop_caches
### Answer
b
### Hint
What occupies buff/cache, and what happens to it when applications need memory?
### Theory
memory-and-load
### Explanation
Linux uses otherwise free memory as a filesystem page cache to speed repeated reads. The kernel automatically reclaims clean cache pages for applications. available, based on /proc/meminfo MemAvailable, estimates allocation possible without swap, accounting for cache that cannot all be reclaimed. Low free with high available is normal. Answer: about 12 GiB.
### Errors
a | free reports completely unused memory. Cache can also become available as the kernel reclaims it on demand.
c | Manual cache dropping is unnecessary for allocation: the kernel reclaims clean pages automatically. drop_caches is a diagnostic tool and usually just slows the system.
### Figures
[]
## sighup-ssh | 3
### Skill
pr-signals | Choose signals and predict process responses
### Question
In an interactive bash session over SSH, an administrator starts ./migrate.sh & without nohup, disown, screen or tmux. The network connection breaks and the job terminates. Which mechanism most likely stopped it?
### Options
a | The shell received SIGHUP on terminal loss and forwarded it to its jobs; the default action is termination
b | sshd sent SIGKILL to every process owned by the user on disconnect
c | The job received SIGTTOU while writing to the terminal, whose default action terminated it
d | The kernel terminates orphan processes when their parent disappears
### Answer
a
### Hint
Which signal historically means ‘terminal disconnected’, and who forwards it to shell jobs?
### Theory
signals
### Explanation
When the connection breaks, the pseudo-terminal closes and the shell receives SIGHUP. Before exiting, interactive bash forwards SIGHUP to its jobs; its default action is termination. nohup makes the signal ignored, disown removes a job from bash's forwarding list, and screen/tmux keep a terminal independent of SSH. Answer: SIGHUP forwarded by the shell after terminal loss.
### Errors
b | sshd does not send SIGKILL to every process of that user. Jobs protected with nohup or running under tmux can survive disconnect, contradicting this explanation.
c | SIGTTOU stops rather than terminates by default, and ordinary background terminal writes trigger it only with stty tostop enabled.
d | Losing a parent does not itself terminate a process. It is adopted by init or another reaper.
### Figures
[]
## exec-builtin | 3
### Skill
pr-lifecycle | Explain process lifetime: fork, exec, wait and exit
### Question
A wrapper runs as bash wrapper.sh:

```bash
echo "start"
exec /usr/bin/myapp --config /etc/myapp.conf
echo "myapp завершился"
```

What is true of its final line with ordinary bash settings?
### Options
a | It runs after myapp exits
b | It never runs: exec replaces the shell process with myapp
c | It runs immediately in parallel with myapp: exec starts a background process
d | It runs only if myapp exits with an error
### Answer
b
### Hint
How does exec differ from ordinary command execution, where the shell first creates a child?
### Theory
process-lifecycle
### Explanation
Normally a shell forks, execs the program in its child, and waits. The exec builtin omits fork: myapp replaces bash's process image with the same PID. There is no shell to return to or read later script lines. If exec fails, noninteractive bash exits unless execfail is enabled. Wrappers use this to give their PID, such as container PID 1, to the real program. Answer: the final line never runs.
### Errors
a | After exec no bash process remains to wait; myapp occupies the same PID.
c | Background execution uses &. exec does not start a parallel process; it replaces the current one.
d | myapp's parent receives its exit status, not the replaced bash. Even a failed exec normally exits noninteractive bash.
### Figures
[]
## loadavg-d-state | 4
### Skill
pr-resources | Interpret CPU load and memory metrics
### Question
An eight-core server has load average near 30, while top reports CPUs 90% idle. ps shows many D-state processes accessing a hung NFS mount. How can high load average coexist with idle CPUs?
### Options
a | Linux load average includes both runnable tasks, R, and uninterruptibly waiting tasks, D
b | Load average is the percentage utilization of one core, so 30 means 30% of one core
c | top averages idle time over the server's entire uptime, while load average is instantaneous
d | Load average includes S-state sleepers, which are always numerous
### Answer
a
### Hint
Which task states contribute to Linux load average? Is that identical to CPU utilization?
### Theory
memory-and-load
### Explanation
Linux load average is the smoothed count of runnable tasks and tasks in uninterruptible waiting over 1, 5 and 15 minutes. Tasks stuck on unavailable NFS can be in D: they need no CPU but still contribute. High load therefore means many tasks are running or waiting, not necessarily busy CPUs. Answer: load average includes D-state tasks.
### Errors
b | Load average is a task count, not a percentage. With fully busy CPUs, sustained load 30 on eight cores would indicate roughly four times the execution capacity.
c | top reports CPU usage over its latest refresh interval. Load average is smoothed over 1, 5 and 15 minutes, not instantaneous.
d | Interruptible sleepers, S, do not contribute; otherwise even idle servers would always show high load.
### Figures
[]
## oom-victim | 4
### Skill
pr-resources | Interpret CPU load and memory metrics
### Question
The kernel log says ‘Out of memory: Killed process 2101 (postgres)’, although a different service had been leaking memory for hours. Kernel settings are default and nobody changed oom_score_adj. Which explanation matches modern Linux OOM-killer behavior?
### Options
a | The victim is selected by oom_score, primarily reflecting process memory consumption adjusted by oom_score_adj
b | The process whose allocation the kernel could not satisfy is killed
c | The longest-running process, having accumulated the most resources, is killed
d | The process using the most CPU when memory runs out is killed
### Answer
a
### Hint
The OOM killer needs to release memory. Which property is useful for selecting a victim?
### Theory
memory-and-load
### Explanation
At memory exhaustion, the OOM killer evaluates eligible processes; /proc/PID/oom_score exposes their scores. Since Linux 2.6.36 the score mainly reflects memory consumption with oom_score_adj adjustment. A highest-scoring victim is not necessarily the leak's cause: postgres may hold more memory. Important processes can be protected with oom_score_adj, while cgroup memory limits constrain the leaking service. Answer: selection by oom_score, mainly based on memory use.
### Errors
b | vm.oom_kill_allocating_task can request killing the allocator, but is disabled by default. Normal selection uses oom_score.
c | Runtime influenced the old pre-2.6.36 heuristic, as a reason against killing. It is not part of the current score.
d | CPU consumption does not enter this score: the objective is to release memory, not CPU time.
### Figures
[]
## pid1-signal | 5
### Skill
pr-signals | Choose signals and predict process responses
### Question
A bash entrypoint.sh runs as PID 1 in a new PID namespace, as in a container. It installs no signal handlers, trap, starts a background service, and waits with wait. Another root process in the same namespace sends PID 1 SIGTERM. What happens?
### Options
a | The script terminates like any bash process without a SIGTERM handler
b | Nothing: the kernel does not deliver to a namespace's init signals for which it installed no handler
c | The script exits and the kernel terminates all remaining namespace processes
d | Nothing: wait ignores SIGTERM until the child finishes
### Answer
b
### Hint
What special role does PID 1 have in a namespace, and how does the kernel protect it from accidental termination?
### Theory
signals, process-lifecycle
### Explanation
pid_namespaces(7) documents that namespace members can send its init only signals for which init installed a handler; even privileged senders face this restriction. Without trap, SIGTERM's default termination action does not apply and this signal is discarded. Such a wrapper resists graceful shutdown; a runtime can eventually send SIGKILL from an ancestor namespace. Remedies include a trap, exec of a service with handlers, or a small init. Answer: nothing happens.
### Errors
a | That would normally happen outside the PID-1 role. Namespace init does not receive the default action of a signal without a handler.
c | The kernel kills other namespace members when namespace init itself exits. Here SIGTERM is not delivered, so init does not exit.
d | An ordinary bash waiting in wait can terminate on SIGTERM without a handler. The special PID-1 role, not wait, explains this behavior.
### Figures
[]
## ps-list | 1
### Skill
pr-lifecycle | Explain process lifetime: fork, exec, wait and exit
### Question
Which command lists all system processes, with their PIDs and the users they run as?
### Options
a | jobs
b | lsof
c | who
d | `ps aux`
### Answer
d
### Hint
One command shows only the current shell's jobs, another open files, and another logged-in users.
### Theory
process-lifecycle
### Explanation
`ps aux` lists system processes, including those without a controlling terminal, with USER, PID, CPU/memory usage, state and command line. The System V-style equivalent is ps -ef. Answer: `ps aux`.
### Errors
a | jobs is a shell builtin showing only jobs launched by that shell.
b | lsof lists open files and the processes holding them, rather than a complete process listing.
c | who reports logged-in users and terminals, not processes.
### Figures
[]
## sigpipe-pipefail | 5
### Skill
pr-signals | Choose signals and predict process responses
### Question
A bash script using set -eo pipefail contains:

```bash
first=$(generate_report | head -n 1)
echo "Первая строка: $first"
```

generate_report prints hundreds of thousands of lines. Sometimes the script exits on the assignment with status 141 and never runs echo. Why?
### Options
a | head returned an error because it did not read all input
b | Command substitution overflowed bash's variable buffer
c | generate_report received SIGPIPE after head closed its pipe, and pipefail made status 141 the pipeline status
d | generate_report received SIGHUP because command substitution disconnects it from the terminal
### Answer
c
### Hint
What happens when a process writes to a pipe whose reader has exited? How does bash encode signal termination?
### Theory
signals, exit-status-errexit
### Explanation
head reads one line and exits, closing the read end. A subsequent write by generate_report to the readerless pipe causes SIGPIPE, signal 13, whose default action terminates it. bash reports 128 + 13 = 141. Without pipefail the pipeline would return head's 0; with it, the assignment returns 141 and `set -e` exits. Timing matters: with small enough output, the writer may finish into the pipe buffer before head exits. Answer: SIGPIPE combined with pipefail.
### Errors
a | head may stop after one line and return 0 without consuming all input. The writer supplies the nonzero status here.
b | Bash variables have no fixed-size buffer. Status 141, 128 + 13, denotes termination by signal 13, SIGPIPE.
d | Command substitution does not change the controlling terminal. SIGHUP has no cause here and its signal number 1 would yield 129, not 141.
### Figures
[]
# systemd | Boot, systemd services and journals
## enable-vs-start | 1
### Skill
sd-units | Manage systemd units: startup, enablement and configuration changes
### Question
nginx is stopped and not enabled at boot. An administrator runs systemctl enable nginx without --now. What is its state immediately afterward?
### Options
a | Running and configured to start at boot
b | Stopped, but configured to start at boot
c | Running, but not configured to start after reboot
d | Stopped and unable to start at boot until daemon-reload is run
### Answer
b
### Hint
What two different actions do start and enable perform?
### Theory
systemd-units
### Explanation
enable creates symlinks according to the unit's [Install] section, for example in multi-user.target.wants, connecting the service to boot-activated targets. Starting it now is the separate start action; enable --now does both. Answer: stopped, but enabled for boot.
### Errors
a | Only enable --now or a separate start starts it immediately. enable alone changes activation configuration.
c | That describes start without enable: running now but not connected to boot activation.
d | enable reloads manager configuration after changing links, so no separate daemon-reload is needed for enabling.
### Figures
[]
## daemon-reload | 2
### Skill
sd-units | Manage systemd units: startup, enablement and configuration changes
### Question
An administrator edits ExecStart in /etc/systemd/system/app.service and runs systemctl restart app. The service starts with its old command, and systemctl warns that the unit file changed on disk. What should be done?
### Options
a | systemctl reload app, asking the service to reread its unit file
b | Reboot: systemd reads unit files only during boot
c | Run systemctl restart app again: the first restart only registers changes
d | Run systemctl daemon-reload, then systemctl restart app again
### Answer
d
### Hint
Does the service or systemd itself read unit definitions, and when?
### Theory
systemd-units
### Explanation
The systemd manager reads unit files and keeps their loaded configuration in memory. After an edit, systemctl daemon-reload reloads unit definitions and rebuilds the dependency tree. Only then does restart use the new command. Answer: daemon-reload followed by restart.
### Errors
a | reload runs the service's ExecReload, typically to reread its application configuration. It does not update systemd's in-memory unit definition.
b | Rebooting would work but is unnecessary: daemon-reload rereads definitions on the running system.
c | restart uses the loaded definition. Repeating it without daemon-reload continues using the old definition.
### Figures
[]
## restart-on-failure | 3
### Skill
sd-lifecycle | Predict systemd service restarts and process shutdown
### Question
A service has Restart=on-failure. Its main process exits by itself with status 0. Will systemd restart it? Type=simple; no other settings redefine success or force a restart.
### Options
a | No: status 0 normally indicates success and does not trigger Restart=on-failure
b | Yes: on-failure restarts after any exit not caused by stop
c | Yes, but at most five times before start-rate limiting applies
d | No: Restart= applies only to Type=forking services
### Answer
a
### Hint
What does systemd consider a failure of the main process?
### Theory
systemd-lifecycle
### Explanation
For this Type=simple service, systemd.service(5) defines on-failure restarts for nonzero exit, abnormal signal termination, operation timeout or watchdog failure. SIGHUP, SIGINT, SIGTERM and SIGPIPE are treated as clean signals under these ordinary settings. Status 0 is successful. Restart=always also restarts after clean exits, except an explicit stop. Answer: no restart.
### Errors
b | That describes Restart=always. on-failure distinguishes clean from abnormal exits.
c | StartLimitIntervalSec and StartLimitBurst limit starts that actually occur. Here a status-0 exit triggers no restart at all.
d | Restart= is not restricted to Type=forking. Type determines startup and main-process tracking, rather than selecting whether restart policy exists.
### Figures
[]
## journal-volatile | 3
### Skill
sd-journal | Use the systemd journal and understand its storage
### Question
After reboot, root runs journalctl -b -1 and finds no entries from the previous boot. Storage in /etc/systemd/journald.conf retains its default auto value. /var/log/journal does not exist. Which explanation is correct?
### Options
a | journalctl shows only the current boot; previous boots require dmesg
b | journald kept logs only in volatile /run/log/journal, which disappeared at reboot
c | SystemMaxUse makes journald delete every previous boot's log on startup
d | The log is in /var/log/syslog, whereas journalctl reads only binary logs in /var/log/journal
### Answer
b
### Hint
What determines journald's storage location with Storage=auto?
### Theory
journald
### Explanation
According to journald.conf(5), auto behaves as persistent if /var/log/journal exists, otherwise as volatile. Volatile logs live in /run/log/journal on memory-backed tmpfs and disappear at reboot. Create /var/log/journal or configure Storage=persistent to retain boots. Answer: logging was volatile.
### Errors
a | journalctl supports previous boots through -b -1 and --list-boots when persistent logs exist. dmesg reads the current kernel ring buffer.
c | SystemMaxUse limits overall journal size, removing oldest files when needed. It does not delete all past boots on every startup.
d | A syslog daemon can create /var/log/syslog when collection and output rules are configured; journalctl does not read it. The missing previous boot is explained by journald's own storage mode.
### Figures
[]
## cgroup-kill | 3
### Skill
sd-lifecycle | Predict systemd service restarts and process shutdown
### Question
A service's ExecStart runs start.sh. The script starts nohup worker & and then continues running. KillMode is unset. systemctl stop also terminates worker, despite nohup. Why?
### Options
a | nohup protects only against SIGHUP, while systemctl stop immediately sends SIGKILL to every process
b | The kernel always terminates children when their parent exits
c | systemd tracks service processes through their control group and by default terminates all of them
d | systemd terminates every process running as the service's user
### Answer
c
### Hint
How can systemd identify service processes even after they detach from their parent?
### Theory
systemd-lifecycle
### Explanation
Each service runs in its own control group, cgroup. Descendants remain there despite nohup, setsid or double-fork detachment. The default KillMode=control-group sends SIGTERM to remaining group processes, then SIGKILL after the timeout. nohup merely ignores SIGHUP. Answer: systemd stops all processes in the service's cgroup.
### Errors
a | By default systemd first sends SIGTERM and only sends SIGKILL after TimeoutStopSec. Crucially, nohup never removes worker from the service's cgroup.
b | Parent death does not normally kill children. Orphans receive a new parent and can keep running.
d | Membership in the service cgroup, not UID, determines the scope. Other services or sessions under the same user are unaffected.
### Figures
[]
## dropin-execstart | 4
### Skill
sd-units | Manage systemd units: startup, enablement and configuration changes
### Question
To change a packaged service's command without editing /usr/lib/systemd/system/app.service, an administrator creates /etc/systemd/system/app.service.d/override.conf:

```bash
[Service]
ExecStart=/usr/bin/app --new-flag
```

After daemon-reload, this simple service fails to start: systemd reports more than one ExecStart. How should the drop-in be fixed?
### Options
a | Precede the new command with an empty ExecStart= assignment to reset the original command list
b | Replace [Service] with [Override], making settings replace rather than extend the original
c | Rename override.conf to app.service within the same app.service.d directory
d | Replace ExecStart with ExecStartPre: drop-ins can only add before/after commands
### Answer
a
### Hint
A drop-in overlays rather than replaces the unit file. What happens to a parameter that can occur more than once?
### Theory
systemd-units
### Explanation
Drop-ins are read after the main unit and merged into it. ExecStart is a list: another assignment adds a command, but non-oneshot services permit only one. An empty assignment resets this list. Put ExecStart= before the new command; systemctl edit app creates a drop-in at the correct location. Answer: add an empty ExecStart= first.
### Errors
b | There is no [Override] section. ExecStart belongs in [Service], including in a drop-in.
c | Within .d directories systemd reads files ending in .conf. It would ignore app.service there.
d | ExecStartPre adds a command before the existing ExecStart rather than replacing it. Reset ExecStart's list specifically; other settings have their own merge rules.
### Figures
[]
## wants-after | 4
### Skill
sd-deps | Distinguish systemd requirement and ordering dependencies
### Question
app.service must start after network configuration. Wants=network-online.target was added, but logs show app sometimes starting before its IP address appears and failing. The wait-online provider is enabled and configured so network-online.target is reached only after the required IP is assigned. app has no After/Before ordering. Which change establishes the required startup order?
### Options
a | Replace Wants= with Requires=: a stronger dependency makes systemd wait
b | Replace network-online.target with network.target, which means fully configured networking
c | Add After=network-online.target: Wants= pulls in the target but imposes no ordering
d | Add Before=network-online.target so the target activates before the service
### Answer
c
### Hint
systemd has independent relationships for what to start and in what order. Which directive controls each?
### Theory
systemd-dependencies
### Explanation
Wants= and Requires= pull a target into the same activation transaction without ordering it; absent an ordering relationship units start concurrently. After= and Before= specify order. Waiting for this network-ready target requires both Wants=network-online.target and After=network-online.target. Answer: add After=network-online.target.
### Errors
a | Requires= strengthens the requirement but still imposes no order. Without After= the service may start concurrently with the target.
b | network.target does not guarantee addresses are assigned. network-online.target is the startup readiness synchronization point, and ordering is still necessary.
d | Before= gives the opposite order: the target waits for the service. To make the service wait for the target, use After=.
### Figures
[]
## requires-no-after | 5
### Skill
sd-deps | Distinguish systemd requirement and ordering dependencies
### Question
b.service specifies Requires=a.service with no After/Before ordering between them. Both are started in the same boot transaction, and a.service fails during startup. According to systemd documentation, what can happen to b.service?
### Options
a | b cannot start: Requires= forbids starting when the required unit fails activation
b | b can start and remain running: without After=, a's activation failure does not block b's start
c | b starts but is stopped when a becomes failed
d | b waits until a successfully restarts, then starts
### Answer
b
### Hint
Compare what Requires= guarantees during activation and explicit stopping, and how After= changes that.
### Theory
systemd-dependencies
### Explanation
Activating b also activates a. systemd.unit(5) specifies that a's failed activation prevents b's start when After=a.service is also present. Without ordering they may start concurrently, and a's failure does not cancel b's activation. Explicitly stopping or restarting a correspondingly stops or restarts b; a failed start is a different event. Answer: b may start and remain running.
### Errors
a | Blocking startup after required-unit failure is documented in conjunction with After=. Without it systemd does not wait for a's result.
c | Explicit stop/restart propagation differs from a failed activation. BindsTo= supplies a stronger relationship to the other unit's active state.
d | Requires= neither waits nor retries a. Ordering controls waiting; a's own Restart= policy controls retry attempts.
### Figures
[]
## journal-unit | 1
### Skill
sd-journal | Use the systemd journal and understand its storage
### Question
Which command shows messages nginx wrote to the systemd journal?
### Options
a | dmesg | grep nginx
b | `systemctl cat nginx`
c | `journalctl -u nginx`
d | `systemctl list-units nginx`
### Answer
c
### Hint
Which utility reads the journal, and how does it select one unit's entries?
### Theory
journald
### Explanation
journalctl reads systemd-journald's journal. -u filters the specified unit, including its output and systemd startup/stop messages. Common additions include -b for this boot, -f to follow, and --since for time filtering. Answer: `journalctl -u nginx`.
### Errors
a | dmesg shows the kernel ring buffer. Ordinary service messages do not go there.
b | systemctl cat displays the unit definition and drop-ins, not logs.
d | systemctl list-units reports loaded/active unit states, not their messages.
### Figures
[]
## mask-unit | 2
### Skill
sd-units | Manage systemd units: startup, enablement and configuration changes
### Question
cups must be impossible to activate manually, at boot or as another service's dependency. Which command achieves that?
### Options
a | `systemctl stop cups`
b | `systemctl disable cups`
c | `systemctl disable --now cups`
d | `systemctl mask cups`
### Answer
d
### Hint
Disabling automatic activation and prohibiting any activation are different. Which command does the latter?
### Theory
systemd-units
### Explanation
systemctl mask links the unit name to /dev/null, making systemd refuse activation manually, at boot, through a dependency or a socket. This is stronger than disable. Add --now to stop an already running unit; systemctl unmask reverses masking. Answer: `systemctl mask cups`.
### Errors
a | stop stops it now but allows a later manual start and boot activation if enabled.
b | disable removes enablement links but does not prohibit manual or dependency activation.
c | disable --now both stops and disables boot activation, but does not forbid later manual or dependency starts.
### Figures
[]
## timer-persistent | 3
### Skill
sd-timers | Schedule periodic work using systemd timers
### Question
backup.timer uses OnCalendar=*-*-* 02:00:00 to activate backup.service. The server was powered off overnight and booted at 09:00, so the overnight backup was missed. Which [Timer] setting makes systemd catch up on the missed activation after boot?
### Options
a | Restart=always
b | AccuracySec=1min
c | Persistent=true
d | WantedBy=timers.target
### Answer
c
### Hint
To detect a missed activation after power-off, the timer must persist its last trigger time. Which option does this?
### Theory
systemd-timers
### Explanation
With Persistent=true, systemd.timer(5) stores the last trigger time on disk. When the calendar timer is reactivated after boot, it triggers if at least one scheduled activation occurred while inactive. The setting applies only to OnCalendar= timers and defaults to false, so missed events normally are not caught up. Answer: Persistent=true.
### Errors
a | Restart= belongs in [Service] and handles process exits. It has no knowledge of missed timer events.
b | AccuracySec= controls permissible timing coalescing, not recovery of missed activations.
d | WantedBy=timers.target in [Install] enables boot activation. The timer was already enabled; without Persistent= it still does not catch up.
### Figures
[]
## simple-daemonize | 5
### Skill
sd-lifecycle | Predict systemd service restarts and process shutdown
### Question
A unit specifies only ExecStart=/usr/sbin/legacyd, without Type=, hence simple. On startup, legacyd traditionally daemonizes: it forks a daemon child and immediately exits its original process with status 0. After systemctl start legacyd, the daemon runs briefly, and systemctl status reports inactive (dead). Why?
### Options
a | systemd prohibits services from creating child processes
b | The daemon received SIGHUP because the service has no controlling terminal
c | Restart= is unset, so systemd did not restart a crashed daemon
d | With Type=simple the original process is main; its exit ends the service, and systemd stops remaining cgroup members, including the daemon
### Answer
d
### Hint
Which process does systemd consider main for Type=simple, and what does its exit mean?
### Theory
systemd-lifecycle, process-lifecycle
### Explanation
Type=simple treats the ExecStart process as main and expects it to remain for the service lifetime. Its status-0 exit means clean service completion. Shutdown then applies default KillMode=control-group, sending SIGTERM to the remaining cgroup processes, including the daemon child. systemd.service(5) recommends Type=forking for self-daemonizing programs, or preferably their foreground mode if available. Answer: original-process exit ended the service and systemd cleaned up the daemon.
### Errors
a | Services may fork children; these remain in their cgroup. The issue is which process systemd tracks as main.
b | The service lacked a controlling terminal from the outset, so there was no terminal hangup. systemd stopped the daemon during service shutdown.
c | Status 0 is a clean exit. Even Restart=always would repeat the same behavior on every activation rather than fix main-process tracking.
### Figures
[]
# network | Networking and remote access
## ip-addr | 1
### Skill
nw-config | Read host addresses and routing configuration
### Question
Which iproute2 command shows IP addresses assigned to the host's network interfaces?
### Options
a | `ip route show`
b | `ip addr show`
c | `ip neigh show`
d | `ss -tln`
### Answer
b
### Hint
Each ip subcommand handles a type of object. Which object is needed here?
### Theory
ip-routing
### Explanation
`ip addr show`, abbreviated ip a, lists interface state and assigned IPv4/IPv6 addresses with prefix lengths. Answer: `ip addr show`.
### Errors
a | `ip route show` lists routes: where packets for different networks are sent. Interface addresses appear only incidentally as source addresses in some routes.
c | `ip neigh show` lists ARP/NDP neighbors, mapping nearby IP addresses to MAC addresses, rather than the host's own interface addresses.
d | `ss -tln` lists listening TCP sockets. Their bound addresses do not constitute the interface configuration.
### Figures
[]
## route-lpm | 2
### Skill
nw-config | Read host addresses and routing configuration
### Question
The host has this routing table, with no other tables or routing rules:
default via 192.168.1.1 dev eth0
10.0.0.0/8 via 192.168.1.254 dev eth0
10.1.0.0/16 dev wg0
Which route is selected for destination 10.1.2.3?
### Options
a | default via 192.168.1.1
b | 10.0.0.0/8 via 192.168.1.254
c | 10.1.0.0/16 dev wg0
d | The two 10.x routes alternate for load balancing
### Answer
c
### Hint
Several entries match. Which rule chooses between them?
### Theory
ip-routing
### Explanation
All three entries match 10.1.2.3: default matches anything, and the address belongs to both /8 and /16 networks. Routing selects the longest matching prefix. /16 is more specific than /8 or default's /0, so the packet uses wg0. ip route get 10.1.2.3 verifies this choice. Answer: 10.1.0.0/16 dev wg0.
### Errors
a | Default, /0, is the least specific match and is used only when no more-specific route matches.
b | The /8 matches, but /16 has the longer prefix and wins.
d | Multipath load balancing is configured explicitly using multiple next hops. Different prefix lengths do not alternate: the more-specific match wins.
### Figures
[]
## listen-loopback | 2
### Skill
nw-sockets | Diagnose network-service reachability through sockets and filtering
### Question
A service responds to curl http://127.0.0.1:8080 on its server. Other machines receive ‘Connection refused’ on port 8080. There is no server-side packet filtering. ss -tln shows:
LISTEN 0 128 127.0.0.1:8080 0.0.0.0:*
What is the cause?
### Options
a | The queue of 128 pending connections is full
b | 8080 is privileged, prohibiting external connections
c | The last column means only clients with source address 0.0.0.0 are accepted
d | The service listens only on loopback 127.0.0.1 and cannot accept connections addressed to external interfaces
### Answer
d
### Hint
Which address appears in the listening socket's local-address column, and where is it reachable from?
### Theory
sockets-filtering
### Explanation
Local Address:Port identifies the socket binding. 127.0.0.1 is loopback, accessible only locally. A packet addressed to the server's external address on 8080 finds no matching socket, so the kernel returns a reset, causing ‘Connection refused’. Configure the service for 0.0.0.0, an appropriate external address or [::]. Answer: it listens only on loopback.
### Errors
a | The values show zero completed connections waiting for accept and a backlog limit of 128, not 128 queued connections. They do not themselves describe the SYN queue; the loopback binding explains this refusal.
b | Ports below 1024 are conventionally privileged. That restriction concerns binding, not accepting external clients.
c | For a listening socket, 0.0.0.0:* represents any remote address/port, rather than an allowed source restriction.
### Figures
[]
## dig-vs-hosts | 3
### Skill
nw-dns | Explain how Linux applications resolve hostnames
### Question
/etc/hosts contains ‘10.0.0.5 api.internal’. /etc/nsswitch.conf specifies ‘files dns’ for hosts. /etc/resolv.conf points directly to DNS server 10.0.0.53, without systemd-resolved. That DNS server answers api.internal with 10.0.0.9. Which addresses do ping api.internal and dig api.internal obtain?
### Options
a | Both obtain 10.0.0.5: /etc/hosts takes precedence for every program
b | Both obtain 10.0.0.9: DNS always overrides a local file
c | ping obtains 10.0.0.9; dig obtains 10.0.0.5
d | ping obtains 10.0.0.5; dig obtains 10.0.0.9
### Answer
d
### Hint
Which resolution mechanism does each program use? Do both consult nsswitch.conf?
### Theory
name-resolution
### Explanation
Like most applications, ping resolves through the C library's getaddrinfo, following the hosts sources in nsswitch.conf. files is first, so /etc/hosts supplies 10.0.0.5. dig is a DNS diagnostic client: it queries the configured DNS server directly without NSS or /etc/hosts, obtaining 10.0.0.9. getent hosts api.internal tests the system's application-facing lookup. Answer: ping 10.0.0.5, dig 10.0.0.9.
### Errors
a | Programs using NSS can consult /etc/hosts. dig directly queries DNS and does not read hosts.
b | nsswitch.conf orders sources for NSS-based applications. Here files precedes dns, so ping receives the local entry.
c | The roles are reversed: ping uses NSS, which consults hosts, while dig queries DNS directly.
### Figures
[]
## firewall-order | 3
### Skill
nw-sockets | Diagnose network-service reachability through sockets and filtering
### Question
An iptables INPUT chain with policy ACCEPT has these ordered rules:
1) -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
2) -p tcp --dport 22 -j ACCEPT
3) -j DROP
An administrator runs iptables -A INPUT -p tcp --dport 8080 -j ACCEPT, but new connections to 8080 still fail. Why?
### Options
a | The chain's ACCEPT policy cancels explicit ACCEPT rules
b | Rules take effect only after restarting the rule-persistence service
c | The new rule was appended after DROP; the first matching terminal ACCEPT/DROP rule ends this chain's processing
d | Rule 1 accepts established traffic and drops new connections before they reach 8080
### Answer
c
### Hint
Where does -A place the rule, and in what order are rules examined?
### Theory
sockets-filtering
### Explanation
The chain is examined top to bottom until a matching terminal action such as ACCEPT, DROP or REJECT. -A appends after rule 3, which drops everything not already accepted by 1 or 2. The new rule is unreachable. Insert it before DROP, for example iptables -I INPUT 3 -p tcp --dport 8080 -j ACCEPT. Answer: the rule follows DROP.
### Errors
a | The policy applies when traversal reaches the end without a terminal rule. Here rule 3 already terminates those packets.
b | iptables changes kernel rules immediately. Services such as netfilter-persistent only save and restore them, including at boot.
d | A nonmatching rule continues to the next rule; it does not implicitly drop. New connections skip rule 1 and continue to 2 and 3.
### Figures
[]
## ssh-strictmodes | 3
### Skill
nw-ssh | Configure SSH access and port forwarding
### Question
alice adds her public key to ~/.ssh/authorized_keys, but sshd still asks for a password. Its log says ‘Authentication refused: bad ownership or modes for directory /home/alice’. The home directory is drwxrwxrwx. Which change fixes this without weakening server security?
### Options
a | `Set StrictModes no in sshd_config`
b | Remove group and others write permission on the home directory, for example chmod 755 /home/alice
c | Make authorized_keys executable with chmod 700 ~/.ssh/authorized_keys
d | Generate a new key pair on the server: sshd rejects keys created elsewhere
### Answer
b
### Hint
Why does sshd care about home-directory permissions as well as the key file?
### Theory
ssh-access
### Explanation
With default StrictModes, sshd checks ownership and modes of authorized_keys, ~/.ssh and the home directory. If others can modify the directory, they can replace ~/.ssh and plant their own key, so sshd distrusts the file. Remove group/others write, for example chmod 755 or 700 /home/alice. Answer: remove group and others write from the home directory.
### Errors
a | Disabling StrictModes suppresses the check but permits others to substitute alice's keys, weakening security contrary to the requirement.
c | The key file needs no execute bit. The log identifies an externally writable home directory, not missing file execute permission.
d | A public key is not tied to its machine of creation. The directory check would also reject a new key.
### Figures
[]
## ssh-local-forward | 4
### Skill
nw-ssh | Configure SSH access and port forwarding
### Question
On a laptop, a user runs ssh -L 5433:db.internal:5432 user@bastion, then psql -h 127.0.0.1 -p 5433 on the laptop. db.internal resolves only through internal DNS reachable from bastion, not the laptop. Which host resolves db.internal and opens the TCP connection to port 5432?
### Options
a | bastion: at the client's request the SSH server connects to db.internal:5432
b | The laptop: ssh resolves the name when creating the tunnel and connects to the database through encryption
c | The database host: it connects back to the laptop's port 5433 through bastion
d | The laptop resolves the name, then bastion connects to the supplied IP
### Answer
a
### Hint
From which side of the SSH connection is the -L destination reached?
### Theory
ssh-access
### Explanation
With local forwarding, the laptop's ssh client listens on 5433. Each incoming connection is carried over SSH to bastion, where sshd resolves db.internal and connects to port 5432. ssh(1) defines this destination connection as originating from the remote machine. The tunnel therefore works without laptop-side resolution of the internal name. Answer: bastion.
### Errors
b | The laptop sends the hostname string to the server without resolving it. The remote side connects to the destination.
c | With -L, bastion's SSH server connects to the database, which accepts the connection. With -R, the SSH server would listen remotely and the SSH client would connect to the specified destination; the database does not automatically call back to the laptop.
d | The hostname is passed as text and resolved on bastion too. Otherwise forwarding would not work for names known only inside the remote network.
### Figures
[]
## pmtu-blackhole | 5
### Skill
nw-path | Diagnose packet delivery along a network path
### Question
Across a new VPN tunnel, SSH connects and login and short commands work. However, cat of a large file stalls; HTTPS to the same server stalls just after TCP connection establishment. Default-size pings succeed without loss. Which explanation best fits all symptoms?
### Options
a | The tunnel's MTU is smaller and ICMP fragmentation-needed messages are filtered, so large packets disappear silently
b | VPN DNS is slow, so large transfers wait for server-side name resolution
c | A firewall allows SSH on 22 but blocks HTTPS on 443
d | The server's TCP receive window is so small that large transfers appear stalled
### Answer
a
### Hint
How do login/short-command packets differ from large-file output or the beginning of a TLS session?
### Theory
path-mtu
### Explanation
Large packets are the common failure. Connection setup, short commands and ordinary ping use small packets; file output and a TLS certificate exchange can use full-sized packets. Tunnel headers reduce effective MTU. A router drops an oversized DF packet and sends ICMP ‘Fragmentation needed’. If filtered, the sender cannot learn the path MTU and keeps retrying oversized packets: a PMTUD black hole. Probe sizes with ping -M do -s. Remedies include allowing required ICMP, lowering MTU or clamping MSS. Answer: reduced tunnel MTU combined with ICMP filtering.
### Errors
b | Resolution happened before connection establishment. Data over an existing TCP connection does not require another DNS lookup.
c | The connection to 443 succeeds, so it is not simply blocked. Large output also stalls inside SSH on port 22.
d | A small receive window slows a transfer rather than fully stopping it, and does not explain this size-related TLS stall after setup.
### Figures
[]
## hosts-file | 1
### Skill
nw-dns | Explain how Linux applications resolve hostnames
### Question
Which file defines static IP-address-to-hostname mappings usable without querying DNS?
### Options
a | /etc/resolv.conf
b | /etc/nsswitch.conf
c | /etc/hostname
d | /etc/hosts
### Answer
d
### Hint
One file specifies DNS servers, one source order, and one the local machine's hostname.
### Theory
name-resolution
### Explanation
/etc/hosts contains ‘address name [aliases]’ records. NSS-based applications consult it when the hosts source list in nsswitch.conf includes files. Answer: /etc/hosts.
### Errors
a | resolv.conf lists DNS servers and search domains, describing how to query DNS rather than the mappings themselves.
b | nsswitch.conf orders sources, for example files dns, but contains no address records.
c | /etc/hostname stores this machine's hostname, not an address/name mapping table.
### Figures
[]
## dual-stack | 4
### Skill
nw-sockets | Diagnose network-service reachability through sockets and filtering
### Question
ss -tln shows LISTEN 0 128 [::]:8080 [::]:*. net.ipv6.bindv6only retains its default 0 and the program did not enable IPV6_V6ONLY. An IPv4 client connects to the server's 192.0.2.10 on port 8080; there is no filtering. What happens?
### Options
a | Refused: an IPv6 socket accepts only IPv6, requiring a separate 0.0.0.0 socket for IPv4
b | It succeeds only if the client also has an IPv6 address
c | The connection is accepted: this socket also accepts IPv4, presenting the client as an IPv4-mapped address such as ::ffff:address
d | It succeeds only if the client uses loopback 127.0.0.1
### Answer
c
### Hint
What determines whether an IPv6 socket is restricted to IPv6 traffic?
### Theory
sockets-filtering
### Explanation
ipv6(7) documents that an IPv6 socket without IPV6_V6ONLY may communicate with IPv4 using IPv4-mapped IPv6 addresses. The default option value comes from net.ipv6.bindv6only, normally 0 here. Thus [::]:8080 also serves IPv4 clients, presented to the application as addresses such as ::ffff:198.51.100.7. Answer: the connection is accepted.
### Errors
a | IPv6-only behavior requires IPV6_V6ONLY=1 or bindv6only=1. Both are disabled here, so a separate IPv4 listener is unnecessary.
b | The client uses ordinary IPv4. Mapping occurs in the server kernel and requires no client IPv6 configuration.
d | Binding to [::] covers the host's addresses, including external ones, not just loopback.
### Figures
[]
## rp-filter | 5
### Skill
nw-path | Diagnose packet delivery along a network path
### Question
A server has eth0 carrying its default route and eth1 on 10.20.0.0/24. Client 198.51.100.7 reaches the eth1 address 10.20.0.5 through that network's router. tcpdump on eth1 sees incoming SYNs, but no interface shows SYN-ACK or RST. The service listens on 0.0.0.0:443, ss shows an empty queue, and there are no firewall rules. net.ipv4.conf.all.rp_filter and net.ipv4.conf.eth1.rp_filter are 1. Which cause is most likely? There is no queue overflow or other packet-filtering mechanism dropping this traffic.
### Options
a | SYN-ACK replies leave eth0 and the client's router drops them as asymmetric
b | Strict reverse-path validation: the route to 198.51.100.7 uses eth0 but arrival was on eth1, so the kernel drops the packet before TCP
c | The service's pending-connection queue is full and silently drops SYNs
d | The service is bound only to eth0's address and does not accept 10.20.0.5
### Answer
b
### Hint
Besides deciding how to reply, the kernel may validate whether an incoming source is plausible. Against which route?
### Theory
ip-routing
### Explanation
With strict rp_filter=1, RFC 3704, source validation checks whether the reverse route uses the receiving interface. The route to 198.51.100.7 defaults through eth0, unlike arrival on eth1, so validation fails before TCP. tcpdump captures earlier and can see the packet, but TCP produces no reply. Remedies include suitable policy routing using ip rule and a separate table for 10.20.0.5, loose rp_filter=2, or a client-network route through eth1. Answer: strict reverse-path filtering.
### Errors
a | If SYN-ACK left eth0, a capture there would show it. No interface shows replies, indicating none were generated.
c | LISTEN Recv-Q counts completed connections waiting for accept, not incomplete SYN requests. That value alone cannot rule out SYN backlog overflow. Here overflow is explicitly excluded, while strict rp_filter and the opposite reverse route establish the drop.
d | 0.0.0.0 listens on every local IPv4 address, including 10.20.0.5. A missing matching socket would normally produce RST, which is absent too.
### Figures
[]
# Theory Library
## streams-redirection | Standard streams, redirection and pipelines
### Body
Linux processes access open files through **file descriptors**, small integers. By convention three are initially open: 0 is standard input, 1 standard output, and 2 standard error. In an interactive shell they usually all refer to the terminal, so normal output and errors share the screen despite following separate streams.

#### The shell performs redirection

The shell, not the launched program, performs redirections. Before starting a command, bash opens the specified files and installs them as the appropriate descriptors. The program simply writes to descriptor 1, whether it refers to a terminal, file or pipe. Crucially, the shell opens files using its own credentials. Putting sudo before the command elevates the command, but not a redirection already performed by the shell.

| Notation | Effect |
| --- | --- |
| `> f` | Descriptor 1 to f, creating or truncating the file |
| `>> f` | Descriptor 1 to f, appending |
| `2> f` | Descriptor 2, standard error, to f |
| `< f` | Descriptor 0 reads from f |
| `2>&1` | Duplicate descriptor 1 onto descriptor 2 |
| `&> f` | In bash, send both output streams to f |

#### Order matters

Redirections execute **left to right**. 2>&1 duplicates descriptor 1's destination *at that moment*, rather than creating a permanent link. Compare:

```bash
cmd > out.txt 2>&1   # first 1 to file, then 2 to the same destination
cmd 2>&1 > out.txt   # first 2 to terminal, then 1 to file
```

Think of descriptors as arrows: 2>&1 points arrow 2 where arrow 1 currently points. Later redirecting arrow 1 leaves arrow 2 unchanged.

#### Pipelines

A pipeline `a | b` connects a's standard output to b's standard input through a kernel pipe. Both execute concurrently: b consumes data as it arrives. a's standard error is excluded unless explicitly redirected, for example `a 2>&1 | b`, or bash's `a |& b`.

> To understand redirection, follow each descriptor's destination after each operation.
### Figures
[]
## shell-expansion | How bash turns a command line into arguments: expansion and quoting
### Body
Before executing a command, bash turns the input line into an argument list. It performs **expansions** in order: braces, tilde, then parameters/variables, command substitution and arithmetic, followed by **word splitting** and **filename expansion** using patterns such as *, ? and [...]. Only the resulting words become program arguments.

#### Word splitting

Expansion results *outside double quotes* undergo splitting using IFS, normally space, tab and newline. Each resulting word is then subject to filename expansion. A variable containing spaces can become several arguments; a value containing an asterisk can expand into filenames.

```bash
value="one two three"
printf '<%s>\n' $value     # three separate arguments
printf '<%s>\n' "$value"   # one argument containing spaces
```

The assignment itself preserves the string. Splitting occurs when the variable is used without quotes.

#### Empty values and tests

An unquoted empty value may produce no argument at all. Do not interpret test solely from its source text: first determine the actual expanded argument list. Double quotes preserve an empty argument; [[ ]] does not perform word splitting. Compare nonempty, empty and space-containing values and inspect their argument lists.

#### Three forms of quoting

- Double quotes preserve one word while permitting variable and command substitution.
- Single quotes suppress expansion: `'$f'` literally contains a dollar sign and f.
- A backslash quotes the next character.

For lists, use arrays: `"${files[@]}"` produces one argument per element while preserving spaces inside each element.

#### Applying the model

By default double-quote expansions, such as `"$var"` and `"$(cmd)"`. Leave them unquoted only when word splitting or filename expansion is intended. `printf '[%s]\n' $var` displays each resulting argument in brackets.
### Figures
[]
## exit-status-errexit | Exit statuses, pipelines and the limits of set -e
### Body
Every command returns an **exit status** from 0 to 255. Zero denotes success; the program defines specific nonzero failure meanings. `$?` contains the last command's status, used by if, while, && and ||.

#### A pipeline's status

A pipeline has one status. Normally it is the **last** command's: `grep x missing | sort` succeeds if sort succeeds, despite grep's missing file. `set -o pipefail` instead uses the rightmost failing command's status, or zero if none fails. Robust scripts often combine pipefail with set -e.

#### What set -e does and omits

set -e, errexit, exits after an unhandled nonzero command, pipeline or compound-command status. Bash ignores it in contexts where failure is expected and tested:

- conditions after if, elif, while or until;
- commands in &&/|| lists except the final command;
- pipeline commands except the last;
- a command whose status is inverted by !.

A subtle consequence: when a **function** or compound command runs in such a context, errexit is ignored throughout its body. A call such as check || handle_error can execute past internal failures and return its last command's status.

```bash
set -e
check() { false; echo "дошли сюда"; }   # false does not abort in the || context
check || echo "не выполнится"            # check returns echo's status 0
```

#### Applying the model

set -euo pipefail is useful protection, not a complete error-handling system. Functions callable as conditions must explicitly check critical operations, for example `cmd || return 1`. A script returns its last executed command's status, so an explicit exit can make intended behavior clear.
### Figures
[]
## subshells-environment | Subshells: where a command runs and what it can change
### Body
Variables, working directory, limits and open files are **process state**. A child inherits a copy, but cannot change its parent's state. The same principle applies to subshells created by bash.

#### Where subshells occur

- Explicit parentheses, `( cd /tmp; ls )`, leave the main shell's directory unchanged.
- Command substitution, `$( ... )`.
- Background commands with &.
- **Pipelines**: bash normally runs each component, including the last, in a separate subshell.

The last point explains a classic error: a while-read loop after | modifies subshell variables, whose values disappear after the pipeline.

```bash
n=0
printf '%s\n' a b c | while read -r x; do n=$((n+1)); done
echo "$n"    # 0: the loop changed a copy

n=0
while read -r x; do n=$((n+1)); done < <(printf '%s\n' a b c)
echo "$n"    # 3: the loop ran in the current shell
```

#### Alternatives

- Feed a loop through redirection or process substitution, < <(...): only the producer runs in a subshell; the loop stays in the current shell.
- shopt -s lastpipe runs the final pipeline component in the current shell when job control is disabled, as in normal scripts.
- Return a result through output, for example `n=$(cmd | wc -l)`.

The same model explains why export inside an executed script cannot change its caller's environment, while source script.sh can: sourced commands execute in the current shell.
### Figures
[]
## text-pipelines | Text pipelines: lines, fields and groups
### Body
Traditional Unix utilities process text as a **stream of lines**. Each performs one operation; pipelines combine them. Correct composition requires knowing each utility's unit of data.

#### Selecting and counting lines

grep selects matching lines and prints each once regardless of match count within it. -v inverts selection; -c directly counts matching lines. wc -l counts lines, wc -w words, and wc -c bytes. Several matches do not turn one selected line into several. If individual matches are required, explicitly choose that mode rather than substituting word count for line count.

#### cut and awk define fields differently

| Utility | Default separator | Consecutive separators |
| --- | --- | --- |
| `cut -f` | Tab | Each separates a field, including empty fields |
| `awk` | Spaces and tabs | Runs collapse; leading whitespace is skipped |

cut suits delimiter-separated text without quoting or embedded delimiters, such as a simple tabular file. General CSV can contain quoted delimiters or embedded newlines and requires a CSV parser.

#### sort and uniq cooperate

uniq compares each line with only its **predecessor**, merging adjacent repetitions. Sort first to bring equal lines together:

```bash
printf '%s\n' red blue red | sort | uniq -c
```

sort groups equal values; uniq -c counts groups. A subsequent sort -rn could order by descending count. For larger data, `awk '{c[$1]++} END {for (k in c) print c[k], k}'` uses an associative array and needs no presort.

#### Check boundaries

Empty input, missing delimiters, extra whitespace and locale-dependent ordering or character classes often cause silent errors. Two or three synthetic input lines can expose these faster than reading documentation alone.
### Figures
[]
## safe-filenames | Arbitrary filenames in pipelines
### Body
A Linux filename is a byte sequence excluding only /, the path separator, and the null byte. Spaces, quotes, asterisks, leading hyphens and even **newlines** are legal. Pipelines treating names as ordinary text lines break on such names.

#### Why familiar approaches fail

- Bare xargs splits on spaces/newlines and interprets quotes and backslashes.
- xargs -d '\n' protects spaces but still splits a name containing a newline.
- while read -r f reads up to newline and, without IFS=, strips leading/trailing whitespace.
- `for f in $(find ...)` subjects names to word splitting and filename expansion.

#### Robust approaches

Because a null byte cannot occur in a name, it is an unambiguous delimiter:

```bash
find . -name '*.log' -print0 | xargs -0 gzip
find . -name '*.log' -exec gzip {} +
while IFS= read -r -d '' f; do gzip -- "$f"; done < <(find . -name '*.log' -print0)
```

The second form avoids textual transmission altogether: find builds the arguments and invokes the command. + batches many names in one invocation; \; invokes once per file.

#### Two more traps

A leading hyphen can be interpreted as an option. Use -- to end options, or a path starting with ./. GNU xargs also invokes the command once without arguments on empty input by default; -r prevents this.

> Whenever names cross a text pipeline, consider a filename containing spaces, a newline and a leading hyphen together.
### Figures
[]
## fhs-layout | Directory hierarchy and virtual filesystems
### Body
The Filesystem Hierarchy Standard, FHS, organizes directories by **data role**: mutable during operation, shareable across machines, or host-specific. Knowing the role helps locate files and determine what can be mounted read-only.

| Directory | Role |
| --- | --- |
| `/etc` | Host configuration: fstab, hosts, ssh/sshd_config |
| `/usr` | Programs/libraries, intended to be shareable and read-only |
| `/usr/share` | Architecture-independent data, documentation and localization |
| `/var` | Mutable logs, queues, caches and service state |
| `/opt` | Add-on packages installed as units |
| `/home`, `/root` | Home directories |
| `/tmp`, `/run` | Temporary data; /run is cleared at boot |

#### Virtual filesystems

Some paths expose kernel interfaces instead of disk-backed data:

- /proc, procfs, exposes processes at /proc/PID/... and system state such as /proc/meminfo and /proc/loadavg.
- /sys, sysfs, exposes devices, drivers and kernel parameters.
- /dev contains device files, usually on devtmpfs.
- /run normally uses RAM-backed tmpfs.

The kernel generates /proc file contents **when read**. Thus ls -l may report size 0 while cat prints many lines: there is no stored content whose length could be reported. Read the generated contents rather than relying on that apparent size to calculate offsets.

#### Applying the model

Look for settings in /etc, service logs/data in /var, and current kernel state in /proc or /sys. Changes through /proc/sys last until reboot; /etc/sysctl.d files make intended settings persistent.
### Figures
[]
## inode-links | Names, inodes and links
### Body
In Unix filesystems, a file and its name are distinct. The **inode** describes type, ownership, permissions, size, timestamps and data-block locations; it contains no filename. Directories map names to inode numbers.

#### Hard links

ln a b creates a second directory entry for the same inode. Neither name is more original than the other. The inode keeps a link count, displayed in ls -l's second column. rm removes a name and decrements the count. Data are released only when that count is zero **and** no open reference remains. Hard links stay within one filesystem and normally cannot name directories.

#### Symbolic links

ln -s target link creates a separate small file containing a **pathname string**, which the kernel resolves on access. Consequently:

- a target may not exist, producing a dangling link;
- deleting or renaming the target can break the link;
- a link may cross filesystems or point to a directory;
- a relative target starts from the link's own directory, not its creation-time working directory.

```bash
cd /home/u
ln -s data.txt /tmp/link              # target resolves to /tmp/data.txt
ln -s /home/u/data.txt /tmp/link2     # absolute target
ln -sr data.txt /tmp/link3            # relative to /tmp: ../home/u/data.txt
```

#### Applying the model

Ask whether the entry stores an inode reference or a pathname. A hard link survives removing another name; a symbolic link depends on its target path. ls -li displays inode numbers, while readlink displays a symbolic link's stored string. Equal inode numbers identify the same file only within a filesystem; comparisons across filesystems require the device-and-inode pair.
### Figures
[]
## open-files-inode | An open file follows its inode, not its name
### Body
A pathname is used during **open**. The open call resolves it to an inode and returns a descriptor holding the open reference. Subsequent descriptor reads/writes do not look up the name again. This explains several important administration behaviors.

#### Deleted but open

rm removes a name. If a process still holds the file open, its inode and blocks remain allocated, and further writes may consume more space. df counts those blocks; du cannot find the removed name. Find such files with lsof +L1 or the (deleted) marker in ls -l /proc/PID/fd. Release space by closing the descriptor, for example restarting the process, or by truncating through /proc:

```bash
: > /proc/1234/fd/7
```

#### Renaming an open file

Within a filesystem, mv uses rename: a directory entry changes while the inode remains. The process keeps writing to the renamed file. Across filesystems, mv copies and removes the source name; an existing writer can then continue on an unlinked old inode, invisible under either name.

#### Log rotation

logrotate therefore supports two approaches:

- **create**: rename the log, create an empty replacement and ask the program to reopen, often via a postrotate signal;
- **copytruncate**: copy contents and truncate the original in place, without asking the program to reopen, but risking loss between copying and truncation.

copytruncate does not change the current offset in the kernel's open file description. Descriptors obtained through dup or fork may share that description and offset. A sequential non-O_APPEND writer that does not reset its offset next writes beyond the new end, creating a hole. O_APPEND selects the current end before every write; other programs may reopen or adjust offsets explicitly. The copy/truncate race still risks data loss.
### Figures
[]
## disk-space-diagnosis | ‘No space left’: finding the exhausted resource
### Body
ENOSPC, ‘No space left on device’, means a filesystem has exhausted **some** resource, not necessarily data blocks. First identify which resource is exhausted and which tool observes it.

#### Blocks and inodes

- df -h reports blocks; df -i reports inodes. ext4's inode count is established at creation. Millions of tiny session, queue or cache files can exhaust inodes while many blocks remain free.
- ext4 commonly reserves around 5% of blocks for root. Ordinary users may hit ENOSPC sooner, but only as free blocks approach exhaustion. Reserved blocks reduce Avail, not increase Used.
- Quota exhaustion instead reports ‘Disk quota exceeded’; ulimit -f can cause ‘File too large’.

#### When df and du disagree

df asks the filesystem about allocated blocks. du walks reachable names and sums the files it finds. A large discrepancy can mean allocated data lacks a reachable name. Common causes are:

1. **Deleted open files**, checked with lsof +L1.
2. **Data hidden under mount points**. Files written before an overlying mount stay on the underlying filesystem. A nonrecursive bind mount exposes that filesystem without nested mounts.
3. Filesystem metadata and journal structures, usually a smaller contribution.

```bash
mkdir -p /mnt/root
mount --bind / /mnt/root
du -xsh /mnt/root/home /mnt/root/var/lib/data
umount /mnt/root
```

#### Diagnostic order

Start with df -h and df -i for the relevant filesystem. Then use du -xh --max-depth=1 across large directories; -x prevents crossing filesystems. If du accounts for much less than df's used space, check deleted open files and data underneath mount points.
### Figures
[]
## unix-permissions | Owner, group and rwx bits
### Body
Every file has an owning user and group. Its permission bits form three triplets: **owner**, **group** and **others**. ls -l displays them after the file-type character: -rw-r----- gives the owner read/write, the group read, and others nothing.

#### Which triplet applies

Without an extended ACL the kernel selects **one** category:

1. If the process owns the file, use owner bits.
2. Otherwise, if one of its groups matches the file group, use group bits.
3. Otherwise use others bits.

Permissions are not added across categories. An owner with --- cannot fall back to a group grant. Root normally bypasses many ordinary permission checks.

#### Octal notation

On regular files, r permits reading, w modifying contents, and x execution by pathname. Without x, ./script.sh fails, while bash script.sh may work because the script is merely read. Each triplet is an octal digit: r=4, w=2, x=1. Thus 640 means rw-r-----, 750 rwxr-x--- and 755 rwxr-xr-x.

#### umask

Programs request an initial mode; **umask** specifies bits to clear. A private-file request of 0600 remains 0600 under umask 002, because the mask adds nothing. Another program requesting 0666 under the same mask receives 0664. Compare individual bits rather than subtracting octal numbers.

umask cannot create execute bits absent from the request. Without a default ACL, the result is requested-mode bitwise AND NOT mask. A default ACL can replace application of umask but is still bounded by the requested mode.

#### Applying the model

To decide whether user X may perform Y, identify the applicable category and required bit. For name operations such as create, delete or rename, inspect **directory** permissions instead.
### Figures
[]
## dir-permissions | Directory permissions: listing, searching and modifying
### Body
A directory stores name-to-inode entries. Its rwx bits control operations on that table, so their meaning differs from regular-file intuition.

| Bit | Directory operation |
| --- | --- |
| `r` | Read the list of names, as with ls |
| `x` | Traverse/search a known name and access its object by path |
| `w` | Add, remove or rename entries, together with x |

#### Consequences

- **x without r** allows opening a known filename, but not discovering the names present; mode 711 home directories illustrate this.
- **r without x** allows listing names, but not accessing their objects or reading their attributes.
- Opening /a/b/c/file requires x on each directory in the path and suitable permission on the file.

#### Deletion changes the directory

Deleting/renaming changes a directory entry rather than file contents. rm therefore needs w and x on the containing directory; ordinary file ownership and write mode do not determine removal permission. A user can remove someone else's read-only file in a directory they control. rm may ask before removing a write-protected file without -f; that prompt is utility policy rather than a kernel prohibition.

#### Sticky directories

A shared writable directory such as /tmp would otherwise allow removing other users' entries. The **sticky bit**, t in the final position of drwxrwxrwt, restricts deletion/rename to the file owner, directory owner or root.

```text
drwxrwxrwt  root root  /tmp          shared sticky directory
drwx--x--x  root root  /srv/d        known-name traversal without listing
```

#### Applying the model

Use file permissions for content access. For creating, deleting or renaming names, inspect the containing directory and its sticky bit.
### Figures
[]
## special-bits | setuid, setgid and sticky
### Body
Three **special bits** supplement rwx. In octal they form a fourth leading digit: setuid=4, setgid=2 and sticky=1. For example chmod 4755 produces rwsr-xr-x.

#### setuid and setgid on executables

A program normally runs with its caller's credentials. An executable's **setuid** bit makes its effective UID become the file owner's on execution. This lets root-owned passwd update /etc/shadow for an ordinary user. setgid similarly changes effective group.

This is powerful and risky: the program receives its owner's privileges, so bugs can become privilege vulnerabilities. Prefer narrower capabilities or tightly scoped sudo rules where appropriate.

#### Why setuid scripts do not work

For #! files, the kernel starts the specified interpreter and passes the script path. A path could be replaced between kernel checking and interpreter reading, and interpreters also respond to environment/settings. execve(2) therefore documents that Linux **ignores** setuid/setgid bits on scripts; normal execution retains the caller's credentials. Privileged scripts can instead be invoked under a precise sudo rule.

#### Directory setgid and sticky

- **Directory setgid** makes new files inherit the directory's group rather than the creator's primary group, useful for shared team directories.
- **Directory sticky** restricts removing/renaming entries to the file owner, directory owner or root; /tmp is the standard example.

A nosuid mount ignores setuid, setgid execution effects and file capabilities. This is useful for removable media or user-writable filesystems.
### Figures
[]
## privilege-delegation | Process credentials and delegated privilege
### Body
The kernel checks a **process's credentials**, not a username in isolation: real/effective UID, GID, supplementary groups and capabilities. Current /etc/passwd or /etc/group contents do not directly replace running-process credentials.

#### Groups are established at login

Login or sshd obtains supplementary groups and installs them through initgroups. Descendants inherit the list. usermod -aG changes account data, but existing sessions retain their previous list. Log in again, or use newgrp/sg for a suitable new process. id without arguments reports current-process groups; id username queries account data. A difference reveals a stale session.

#### sudo elevates a command, not its caller's shell

sudo executes the **specified command** as another user. Redirections, substitutions and patterns processed earlier by the calling shell use that shell's privileges:

```bash
sudo echo text > /etc/file          # the user's shell opens the file: denied
echo text | sudo tee /etc/file      # root's tee opens the file
sudo sh -c 'echo text > /etc/file'  # root's shell processes the whole line
```

#### Capabilities grant a subset of root

Linux divides root privileges into several dozen **capabilities**, for example CAP_NET_BIND_SERVICE for privileged ports, CAP_NET_ADMIN for network administration, and CAP_SYS_PTRACE for tracing other processes. They can be granted through:

- an executable: setcap cap_net_bind_service=+ep /usr/local/bin/websvc, where e/p mean effective/permitted;
- a systemd service: AmbientCapabilities=CAP_NET_BIND_SERVICE.

An otherwise unprivileged process can receive just the needed capability instead of setuid-root's broad privileges.

#### Choosing a mechanism

Identify the process and exact privilege required. Use a capability for one kernel privilege, a narrow sudo rule for an administrative command, or group/resource permissions for ordinary resource access. Remember that group changes require a new credential-bearing process.
### Figures
[]
## posix-acl | ACLs and their mask
### Body
Traditional permissions distinguish owner, owning group and others. **POSIX access control lists**, ACLs, add named users/groups, for example setfacl -m u:bob:rw file. Inspect them with getfacl; ls -l marks an extended ACL with + after the permissions.

#### ACL entries

```text
user::rw-        owner
user:bob:rw-     named user
group::---       owning group
mask::rw-        mask
other::---       others
```

Access checks select the applicable category: owner, named user, matching groups, then others.

#### The mask is an upper bound

**mask** limits named users, named groups and the owning group. Effective permissions are the intersection of their entries with the mask. Owner and others are unaffected. With an extended ACL, ls -l's **middle mode triplet** represents the mask rather than the owning group's entry; chmod's corresponding mode change therefore changes the mask.

For example, a named group entry rwx under mask r-x remains stored as rwx but is effective only as r-x. Changing the entry without widening the mask does not grant write. Identify the process's category, apply the mask where relevant, and inspect getfacl after mode changes.

#### Applying the model

If access is narrower than the named entry suggests, inspect mask and getfacl's #effective annotations. setfacl -m normally recalculates the mask to include relevant entries; chmod g-w narrows it. Directories can also carry a default ACL, set with setfacl -d and displayed as default: entries.

#### Default ACLs and umask

A newly created file/subdirectory inherits the parent's default ACL as its access ACL instead of applying the process umask. Requested creation permissions still restrict it: touch's 666 request leaves no effective execute bit. A shared directory can thus grant group write under a strict umask only when both the inherited group entry and mask allow it. Subdirectories additionally inherit the default ACL itself.

The creation mode can restrict but never widen an inherited mask. To predict access, know the complete default ACL and confirm the file is new rather than an existing file merely receiving updated timestamps.
### Figures
[]
## signals | Signals and their delivery
### Body
A **signal** is an asynchronous notification from the kernel or another process. Default actions include termination, termination with a core dump, stop, continue or ignore. A process can install a **handler** or ignore a signal, except SIGKILL and SIGSTOP, which cannot be caught or ignored.

| Signal | Number | Typical source | Default action |
| --- | --- | --- | --- |
| SIGHUP | 1 | Terminal hangup; daemon reload convention | Terminate |
| SIGINT | 2 | Terminal Ctrl+C | Terminate |
| SIGKILL | 9 | kill -9 | Uncatchable termination |
| SIGPIPE | 13 | Writing to a pipe without a reader | Terminate |
| SIGTERM | 15 | Default kill, service shutdown | Terminate |
| SIGSTOP / SIGCONT | — | Suspend/resume | Stop/continue |

#### Request first, force later

kill PID sends SIGTERM so the program can close connections, save data and exit. SIGKILL permits no cleanup and is a fallback when graceful stopping fails. systemd similarly defaults to SIGTERM, then SIGKILL after a timeout. A task blocked in uninterruptible D state may not complete termination until its kernel wait returns.

#### Signal exit statuses

Bash reports signal termination as 128 plus the signal number: 130 for SIGINT, 137 for SIGKILL, often seen with OOM, 141 for SIGPIPE and 143 for SIGTERM. Status 141 can be normal for producer | head -n 1, when head stops reading. With set -o pipefail it can become the pipeline status, causing set -e to exit unexpectedly. Check the status explicitly or change the construction to avoid unnecessary producer output.

#### SIGHUP and terminal sessions

When an SSH terminal disappears, the shell receives SIGHUP; interactive bash forwards it to its jobs before exiting. Unprotected background work may therefore terminate. Alternatives include:

- nohup cmd &, ignoring SIGHUP;
- disown, removing a job from bash's table;
- setsid, creating a new session without a controlling terminal;
- tmux/screen, maintaining an SSH-independent terminal;
- a systemd service for long-lived work.

#### PID 1 is special

System or PID-namespace init, PID 1, receives special kernel protection. pid_namespaces(7) states that namespace members, including root, can send it only signals for which it **installed a handler**. SIGKILL/SIGSTOP from an ancestor namespace are forcibly delivered. Thus a PID-1 shell wrapper without trap may ignore graceful SIGTERM shutdown, leaving the runtime to time out and force SIGKILL. Use exec of a real signal-handling program, explicit traps, or a small init such as tini.
### Figures
[]
## process-lifecycle | Process lifetime: fork, exec and wait
### Body
Unix process creation separates two operations. **fork** creates a child with a new PID. **exec** replaces the current process image, preserving PID and open files except close-on-exec descriptors. Ordinary execution preserves credentials, but setuid, setgid or file capabilities can change them. Between fork and exec, the child can change descriptors, working directory or privileges; shells use this for redirection.

#### How a shell starts a command

For a normal external command, bash forks, configures the child and execs the program there, then uses **wait** to collect its completion. The exec builtin instead replaces the shell itself:

```bash
echo "подготовка"
exec /usr/bin/myapp --config /etc/myapp.conf
echo "сюда управление не вернётся"
```

Wrappers use this to let the real program occupy their PID and receive signals directly, particularly container PID 1. Failed exec normally exits noninteractive bash.

#### Exit, zombies and orphans

An exited process releases its user memory and files, but a kernel record retains its status until its parent calls wait. This **zombie** appears as Z or <defunct> in ps. It executes no work and cannot be killed because it has already exited. The parent reaps it with wait. If the parent exits, init or a designated subreaper **adopts** its live and zombie children and collects their statuses. Orphaning itself does not kill a process.

Many zombies indicate a parent that fails to wait. They consume no CPU or application memory, but still occupy kernel process records and PIDs.

#### Inspecting processes

ps aux or ps -ef lists processes with user, PID, state and command. ps -o pid,ppid,stat,cmd selects columns, while pstree -p displays parentage. The jobs builtin instead shows only the current shell's jobs.

| STAT | Meaning |
| --- | --- |
| R | Running or runnable |
| S | Interruptible sleep waiting for an event |
| D | Uninterruptible wait, commonly I/O |
| T | Stopped by a signal or debugger |
| Z | Zombie |
### Figures
[]
## memory-and-load | Load average, memory and the OOM killer
### Body
Load average, free memory and OOM messages are often misinterpreted because their names suggest more than they actually measure.

#### Load average

Linux load averages are smoothed **task counts** over 1, 5 and 15 minutes, including runnable R and uninterruptibly waiting D tasks. They are neither percentages nor CPU utilization. With busy CPUs, load near eight on eight cores suggests full execution capacity. High load can also coexist with idle CPUs when tasks wait in D on slow disks or unavailable NFS. Compare load with top/vmstat CPU and iowait data and inspect D tasks:

```bash
ps -eo state,pid,cmd | awk '$1=="D"'
```

#### Free versus available

Linux uses spare memory as a filesystem **page cache**, reclaiming clean pages for applications on demand. The free column is consequently often small. **available**, MemAvailable in /proc/meminfo, estimates how much applications can obtain without swapping, accounting for cache that is not immediately reclaimable, including dirty pages and other memory uses such as tmpfs/shared memory. Manually dropping cache does not create additional application capacity and is mainly useful for controlled experiments.

#### The OOM killer

When allocation cannot be satisfied by reclaim or available swap within the relevant memory domain, the kernel may invoke the **out-of-memory**, OOM, killer. /proc/PID/oom_score exposes a process score. Since Linux 2.6.36 it is largely memory-based, with oom_score_adj from -1000, protected, to +1000. The chosen eligible victim is **not necessarily** the leak's cause: a large database may score above a smaller growing service. vm.oom_kill_allocating_task separately requests targeting the allocating task.

Practical controls include cgroup memory limits, systemd MemoryMax=, which can localize OOM to a group; oom_score_adj for critical processes; and checking ‘Out of memory: Killed process’ in journalctl -k or dmesg.
### Figures
[]
## systemd-units | systemd units: state, enablement and configuration changes
### Body
systemd manages **units**: services, .service, mounts, sockets, timers and targets, .target. A unit definition has independent notions of **current activity** and **enablement**, linkage into targets activated at boot.

#### start versus enable

| Command | Effect |
| --- | --- |
| `systemctl start app` | Start now without changing boot enablement |
| `systemctl enable app` | Create [Install] links such as multi-user.target.wants/ without starting |
| `systemctl enable --now app` | Do both |
| `systemctl disable app` | Remove links; stop only with --now |
| `systemctl mask app` | Link the unit to /dev/null, refusing manual and dependency activation |

enable/disable reload manager configuration after changing links.

#### Paths and precedence

Packages install under /usr/lib/systemd/system, sometimes /lib/systemd/system. Administrator definitions go under /etc/systemd/system. A same-named /etc definition overrides the packaged file. For individual settings use a **drop-in**, such as /etc/systemd/system/app.service.d/override.conf, created by systemctl edit app. systemctl cat app shows the definition and drop-ins.

#### Merging drop-ins

Merge rules depend on the setting. Empty ExecStart= resets that command list before a replacement is added. Dependencies such as After= can only be added in a drop-in; an empty assignment cannot remove them. Removing one requires a full overriding unit definition.

```ini
[Service]
ExecStart=
ExecStart=/usr/bin/app --new-flag
```

Without the reset, a simple service would have two ExecStart commands and be rejected; multiple startup commands are permitted only for Type=oneshot.

#### daemon-reload

The manager keeps loaded definitions in memory. After manual edits, systemctl daemon-reload rereads units and rebuilds dependencies. Without it, restart uses the old loaded definition and status can warn that the disk file changed. systemctl reload app is different: it invokes the service's ExecReload to reload **application** settings, not the manager's unit definition.
### Figures
[]
## systemd-dependencies | systemd dependencies: requirements versus ordering
### Body
systemd provides two independent relationships:

- **Requirements**, Wants=, Requires= and BindsTo=, specify what else to activate.
- **Ordering**, After= and Before=, specifies what to wait for.

A requirement alone activates both concurrently. Ordering alone applies if both participate in a transaction; it does not pull the other unit in.

#### Requirement types

| Directive | Activation | Other unit stops or fails |
| --- | --- | --- |
| `Wants=` | Pulls it in; failure does not prevent us | No stop coupling |
| `Requires=` | Pulls it in; with After= its activation failure blocks ours | Explicit stop/restart of it correspondingly stops/restarts us |
| `BindsTo=` | Similar activation requirement | Stronger coupling to its inactive state |

systemd.unit(5)'s Requires= guarantee that a required unit's failed activation blocks our start applies **with After=**. Without ordering they may start concurrently and our service can continue despite that failure. Documentation generally recommends Wants= with After= for ordinary dependencies.

#### Waiting for networking

A service needing a configured address typically uses:

```ini
[Unit]
Wants=network-online.target
After=network-online.target
```

network.target does not imply address assignment. network-online.target is reached according to its enabled wait-online provider, such as systemd-networkd-wait-online. Wants= alone pulls it in without waiting. The required readiness guarantee exists only if the provider is enabled and configured for the relevant address or interface. This is startup synchronization, not continuous connectivity monitoring.

#### Checking behavior

systemctl list-dependencies app displays requirements; systemd-analyze critical-chain app shows boot ordering. For an early start, inspect missing After=. For a start blocked by another unit, inspect Requires= and BindsTo=. 
### Figures
[]
## systemd-lifecycle | Service lifetime: restarts and process shutdown
### Body
systemd tracks all service processes, decides what exits mean and knows how to stop the entire service, rather than merely launching one command.

#### Control groups

Each service has its own **control group**, cgroup. Descendants stay in it despite double-forking, nohup or setsid: changing parent/session does not change cgroup membership. systemctl status can show the whole tree, and limits such as MemoryMax= or CPUQuota= apply to the group.

#### Main-process tracking: Type=

| Type | Startup considered complete | Main process |
| --- | --- | --- |
| `simple`, default here | Immediately after starting ExecStart | ExecStart process |
| `exec` | After successful program exec | ExecStart process |
| `forking` | After original parent exits | Remaining daemon child; PIDFile can identify it |
| `notify` | After READY=1 notification | ExecStart process |
| `oneshot` | After command completion | No long-lived main process |

Match Type to actual program behavior. A self-daemonizing program under simple exits its original process; systemd interprets that as service completion and stops the remaining cgroup, including the daemon. Use forking or preferably a foreground mode. If other units depend on actual readiness, notify is more precise than simple's immediate startup completion.

#### Stopping

systemctl stop executes ExecStop when configured, then applies the stop signal, normally SIGTERM. Remaining processes receive SIGKILL after TimeoutStopSec. KillMode controls recipients:

| KillMode | Recipients |
| --- | --- |
| `control-group`, default | All service-cgroup processes |
| `mixed` | Main process gets SIGTERM; all get timeout SIGKILL |
| `process` | Main process only |

Documentation discourages process and none because processes can outlive a service considered stopped. Work that should survive independently belongs in a separate service.

#### Restart policy

Restart= handles main-process exit. Clean completion normally includes status 0; for non-oneshot types, SIGHUP, SIGINT, SIGTERM and SIGPIPE are also clean, as are configured SuccessExitStatus= statuses.

| Restart= | Restart condition |
| --- | --- |
| `no` | Never, default |
| `on-failure` | Nonzero exit, unclean signal, timeout or watchdog |
| `on-abnormal` | Abnormal signal, timeout or watchdog, not ordinary nonzero exit |
| `always` | Any completion except explicit stop |

StartLimitIntervalSec= and StartLimitBurst= limit frequent starts; exceeding the limit can leave the unit failed with a start-rate message. Documentation recommends on-failure for long-running services.
### Figures
[]
## journald | The systemd journal and its storage
### Body
**systemd-journald** collects kernel, early-boot, service stdout/stderr and syslog messages into a structured binary journal. Entries include metadata such as unit, PID, UID, boot ID and priority, making filtering straightforward.

```bash
journalctl -u nginx --since "1 hour ago"   # one service
journalctl -b -1 -p err                    # previous boot's errors
journalctl --list-boots                    # retained boots
journalctl -k                              # current boot's kernel messages
journalctl -f                              # follow new entries
```

#### Storage locations

Storage= in /etc/systemd/journald.conf selects:

| Storage | Behavior |
| --- | --- |
| `volatile` | /run/log/journal in memory; lost at reboot |
| `persistent` | /var/log/journal on disk, temporarily /run during early boot |
| `auto`, default | Persistent **if /var/log/journal exists**, otherwise volatile |
| `none` | No local storage; forwarding only |

With otherwise default configuration, that directory's existence determines persistence. Many distributions create it, while minimal images/containers may not; previous-boot queries then have no retained data after reboot. Create /var/log/journal with suitable ownership, for example through systemd-tmpfiles, and restart journald, or set Storage=persistent.

#### Size and forwarding

SystemMaxUse=, SystemKeepFree= and MaxRetentionSec= constrain journal size and age; the oldest files are removed when necessary.

If syslog forwarding is configured, or rsyslog reads the journal through a module, rsyslog can write text logs according to its rules, such as /var/log/syslog or /var/log/messages. Package installation alone guarantees neither collection nor those files. journalctl does not read those text logs.
### Figures
[]
## systemd-timers | systemd timers: schedules and missed activations
### Body
A systemd **timer**, .timer, activates another unit at a scheduled time, usually its same-named service: backup.timer triggers backup.service. The service performs the work; the timer controls timing. Jobs therefore inherit service facilities such as journalctl -u backup.service, resource limits, dependencies and separate users.

#### Schedule controls

| Setting | Meaning |
| --- | --- |
| `OnCalendar=` | Calendar schedule, such as *-*-* 02:00:00 or daily |
| `OnBootSec=` | Delay since boot |
| `OnUnitActiveSec=` | Delay since the service's last activation |
| `RandomizedDelaySec=` | Random delay to spread work across machines |
| `AccuracySec=` | Permitted coalescing tolerance |

Check a calendar expression with systemd-analyze calendar "*-*-* 02:00:00". systemctl list-timers shows upcoming activations.

#### Missed events

An ordinary timer misses events while the host is off. Persistent=true, only for OnCalendar=, stores its last trigger time on disk. On activation after boot, if at least one event was missed while inactive, it triggers the service, subject to RandomizedDelaySec=. This resembles anacron for intermittently powered machines.

```ini
[Timer]
OnCalendar=*-*-* 02:00:00
Persistent=true

[Install]
WantedBy=timers.target
```

#### Enable the timer

Enable **the timer**, not the service: systemctl enable --now backup.timer. WantedBy=timers.target connects it to boot activation. The service generally needs no [Install] enablement because the timer activates it. Restart= and other service-exit settings do not control the schedule.
### Figures
[]
## ip-routing | Addresses and routing
### Body
Modern Linux uses ip from **iproute2** to inspect/change network objects.

| Command | Objects |
| --- | --- |
| `ip link` | Interfaces, state, MTU and MAC |
| `ip addr` | Assigned IPv4/IPv6 addresses |
| `ip route` | Routes |
| `ip neigh` | Neighbor IP/MAC mappings through ARP/NDP |
| `ip rule` | Routing-table selection rules |

Older net-tools commands ifconfig, route and netstat may be absent and do not expose all modern configuration equally well.

#### Choosing a route

A route describes a destination prefix and a gateway, via, or interface, dev. Within the selected routing table, matching destination routes are compared by **longest prefix**. The default route, 0.0.0.0/0, is the least specific fallback.

```text
default via 192.168.1.1 dev eth0        /0  matches any address
10.0.0.0/8 via 192.168.1.254 dev eth0   /8
10.1.0.0/16 dev wg0                     /16 most specific for 10.1.x.x
```

10.1.2.3 matches all three, so /16 wins. 10.2.0.1 uses /8; 8.8.8.8 uses default. Metrics compare otherwise matching routes with the **same** prefix.

#### Reverse-path validation

The kernel can validate an incoming source against its reverse route, helping resist source spoofing under RFC 3704. net.ipv4.conf.*.rp_filter values are 0, disabled; 1, strict, requiring the best reverse path through the arrival interface; and 2, loose, requiring some route to the source. The maximum of all and the interface-specific value applies.

On multihomed hosts strict mode can reject legitimate asymmetric traffic: a packet arrives on eth1 while its source routes through eth0. It is dropped before TCP, although tcpdump captures it earlier. Remedies include appropriate source policy routing with ip rule and a separate table, loose validation where suitable, or corrected routes.

#### Checking the actual choice

ip route get 10.1.2.3 reports the chosen route, interface and source, accounting for policy rules and multiple tables. Prefer this to mental calculation on VPN, policy-routing and container networks.
### Figures
[]
## sockets-filtering | Sockets, bind addresses and packet filtering
### Body
A server creates a socket, **binds** an address/port and listens. The binding determines which local destinations it accepts.

| Binding | Reachability |
| --- | --- |
| `127.0.0.1` or `::1` | Local host only |
| Specific address, such as 10.0.0.5 | That local address |
| `0.0.0.0` | All local IPv4 addresses |
| `[::]` | All local IPv6 addresses, often IPv4 too |

ipv6(7) documents that an IPv6 socket without IPV6_V6ONLY can accept IPv4 through mapped addresses such as ::ffff:192.0.2.1. Its default comes from net.ipv6.bindv6only, normally 0. Consequently [::]:8080 commonly serves both families, and an overlapping 0.0.0.0:8080 bind can report ‘address already in use’.

ss -tlnp lists listeners, addresses and processes. For LISTEN 0 128 127.0.0.1:8080 0.0.0.0:*, the numbers describe current completed connections awaiting accept and the listening backlog limit, followed by the local binding and an unspecified remote peer. LISTEN Recv-Q is **not** the incomplete SYN queue; an empty accept queue alone cannot exclude SYN backlog overflow.

#### Client symptoms

- **Connection refused** usually means the host returned RST because no socket matched, often due to loopback-only binding. A rejecting firewall rule can also cause refusal.
- **Timeout** means no response: DROP filtering, path loss or an unreachable host are possibilities.

#### Ordered chain traversal

Within the considered iptables INPUT chain, rules are evaluated in order. A matching ACCEPT or DROP ends that chain; later rules are not reached. ACCEPT at an arbitrary filtering stage does not universally guarantee delivery, because other chains/stages may still check the packet.

```bash
iptables -L INPUT -n --line-numbers
iptables -I INPUT 3 -p tcp --dport 8080 -j ACCEPT
```

iptables/nft commands change kernel rules immediately, but persistence across reboot requires the relevant configuration/service, such as netfilter-persistent, firewalld or nftables configuration.

#### Diagnostic sequence

First check the actual listener with ss. Then capture arrival with tcpdump. Inspect filtering counters with iptables -L -v or nft list ruleset. Following these layers separates service binding failures from network/filtering failures.
### Figures
[]
## name-resolution | Name resolution: NSS, /etc/hosts and DNS
### Body
Applications commonly turn hostnames into addresses through the C library's getaddrinfo rather than querying DNS directly. **NSS**, Name Service Switch, uses the hosts: line in /etc/nsswitch.conf to select sources and their order.

```text
hosts: files dns
```

This checks /etc/hosts first, files. A successful lookup normally ends the search; otherwise DNS servers in /etc/resolv.conf are queried. Other modules include resolve for systemd-resolved, myhostname and mdns.

#### NSS clients versus direct DNS clients

- **NSS-based** programs commonly include ping, curl, ssh and many applications, which can see /etc/hosts.
- **Direct DNS diagnostics**, dig, host and nslookup, construct DNS queries for the configured or explicitly selected server and do **not read /etc/hosts themselves**.
- Applications with their own resolver, including some Go configurations or browsers using DNS over HTTPS, may differ.

Thus dig and an application can legitimately obtain different addresses. Use getent hosts or getent ahosts for an NSS lookup matching the system resolution path.

#### systemd-resolved adds a layer

Many systems point /etc/resolv.conf to the local stub 127.0.0.53. systemd-resolved itself can consult /etc/hosts, cache results and route different domains through different DNS servers, such as VPN-specific resolvers. Therefore even dig querying that stub can receive a hosts-derived address. resolvectl query inspects this resolution path.

#### Applying the model

First identify whether the affected program uses NSS or its own DNS request. Then inspect sources in order: local hosts data, the resolver selected by /etc/resolv.conf, and upstream DNS.
### Figures
[]
## ssh-access | SSH keys, permission checks and port forwarding
### Body
SSH provides an encrypted channel between client and server for login, commands, file transfer and TCP forwarding.

#### Public-key login

Keep the private key on the client and place the public key in the server's ~/.ssh/authorized_keys. Public keys are not tied to their machine of creation. The client proves possession of the private key matching an authorized entry.

sshd trusts authorized_keys only if unauthorized users could not replace it. Default StrictModes checks ownership and permissions of the file, ~/.ssh and the home directory. Unsafe group/others write permissions can cause ‘bad ownership or modes’ rejection. Correct permissions, commonly 755 or 700 for the home, 700 for .ssh and 600 for authorized_keys, rather than disabling the security check and allowing key substitution.

#### Port forwarding

| Option | Listener | Destination connection made by |
| --- | --- | --- |
| `-L lport:host:hport` | Client at lport | SSH server to host:hport |
| `-R rport:host:hport` | SSH server at rport | Client to host:hport |
| `-D port` | Client SOCKS proxy | SSH server to requested destination |

With **local forwarding**, ssh -L 5433:db.internal:5432 bastion listens locally on 5433. Connections cross SSH to bastion, where **sshd** resolves db.internal and connects to 5432. Names and destination addresses are interpreted on the server side, allowing access to internal destinations unknown to the client. localhost in -L 8080:localhost:80 means the SSH server, not the client.

#### Security

Local forwarded listeners normally bind loopback; -g or an explicit non-loopback address can expose them to other machines. Server controls include AllowTcpForwarding and PermitOpen. For jumping through a host, ssh -J bastion target is preferable to agent forwarding, -A: root on an agent-forwarded intermediate host can use that agent while the connection exists.
### Figures
[]
## path-mtu | MTU and Path MTU Discovery
### Body
**MTU**, Maximum Transmission Unit, is the largest IP packet a link carries without fragmentation, commonly 1500 bytes on Ethernet. VPN, GRE, VXLAN and WireGuard tunnels add headers, reducing effective MTU, for example to 1420 or 1400. The path MTU is the smallest link MTU along the path.

#### Learning the path MTU

IPv4 TCP stacks commonly set **DF**, Don't Fragment. A router unable to forward an oversized DF packet drops it and returns ICMP ‘Fragmentation needed’ with an allowed size. IPv6 uses ‘Packet Too Big’; routers do not fragment forwarded packets. The sender reduces packet size. This is **Path MTU Discovery**, PMTUD.

#### PMTUD black holes

If needed ICMP is filtered, the sender may keep retransmitting oversized packets without learning the cause. Typical symptoms include:

- successful small-packet connection handshakes;
- working SSH login and short commands;
- stalled large output, file transfers or page loads;
- TLS stalling after TCP setup when certificate traffic needs larger packets;
- successful default-size pings.

#### Testing and repair

Controlled no-fragment probes help locate a size threshold:

```bash
ping -M do -s 1472 server   # 1472 plus 28 header bytes gives 1500
ping -M do -s 1372 server   # 1400
tracepath server            # report discovered path MTU
```

Prefer allowing required ICMP, IPv4 type 3 code 4 and IPv6 Packet Too Big; configure a correct tunnel MTU; or clamp TCP MSS at a boundary, for example TCPMSS --clamp-mss-to-pmtu. MSS clamping affects TCP only and is common on VPN gateways.

When small traffic succeeds but large traffic fails, diagnose packet-size behavior as well as ports and protocols.
### Figures
[]
