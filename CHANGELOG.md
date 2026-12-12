# 更新记录 / Changelog

## v1.9.0 · 2026-12-12

- 「检视动作目录」可搜索、排序或筛选 22 款刀的 42 段检视动作。每段有三张可跳转的姿态预览，任选两段可直接打开同秒 A/B。
- Browse 42 inspect clips across 22 knives. Search and filter, open one of three sampled poses at its exact time, or choose two clips for elapsed-time A/B.

## v1.8.0 · 2026-12-11

- 「对比收藏板」最多保存 12 组可预览的检视或切刀对比。重新打开会恢复两侧动作和暂停时间，切刀的区间标记也会恢复；不上传、不自动播放。
- Save up to 12 inspect or equip comparisons on a browser-local board with paired previews. Reopen the same actions, paused time and equip interval marks without autoplay.

## v1.7.0 · 2026-12-10

- 检视 A/B 可在默认的按进度对比与「按实际秒数」间切换。先结束的一边保留末帧；点击 A/B 时长条可直接定位各自的结束时刻。
- Inspect A/B can alternate between normalized progress and a shared elapsed clock. The shorter animation holds its final pose, and each duration bar jumps to its own ending.

## v1.6.0 · 2026-12-09

- 切刀对比新增「区间循环与微调」：用当前时间标记起止点，让两边只循环同一小段；暂停时可按 ±1/60 秒微调。较短的动作仍停在末帧。
- Equip comparison can loop a marked interval on the shared clock and nudge a paused pose by 1/60 s. Shorter animations still hold their final pose.

## v1.5.0 · 2026-12-08

- 切刀对比新增「动作分解」：把两段动作在相同秒数的姿态并排展示，点一组姿态就能暂停定位。较短一侧到头后仍显示末帧。
- Open the equip storyboard to see side-by-side poses at matching elapsed times. Select a pair to pause at that time; the shorter animation holds its last pose.

## v1.4.0 · 2026-12-07

- 新增「切刀时长总览」：22 款刀的 29 段切刀动画共用一条秒尺，可搜索、排序，任选两段打开暂停对比。时长含收刀段，不是实机测速。
- Browse, sort and search 29 included equip animations for 22 knives on one common time scale. Choose any pair to open a paused comparison. Atlas durations include stow and are not gameplay timings.

## v1.3.0 · 2026-12-06

- 切刀对比支持分享链接：保存左右两把刀、各自的标准或变体动作和当前秒数，打开后暂停在同一位置。主页可直接打开截图里的 1.80 秒示例。
- Share a paused equip comparison with both knives, their selected animations and the current time. Open the homepage example to jump straight to 1.80 s.

## v1.2.0 · 2026-12-05

- 新增「切刀对比」：左右各选刀型和动作，共用秒表；动作先结束的一侧停在末帧。保留原检视 A/B 的按进度对比。此模式不含实机录像。
- Compare two equip animations on one elapsed-seconds timeline. The shorter clip holds its final pose. Inspect A/B keeps its original percentage-based timing. No gameplay footage is included.

## v1.1.2 · 2026-12-02

- README 加入醒目的[在线试玩入口](https://tb20171017-bit.github.io/fps-inspect-atlas/)，并保留离线单文件的使用说明。
- The README now links directly to the [live demo](https://tb20171017-bit.github.io/fps-inspect-atlas/) and keeps the offline instructions.

## v1.1.1 · 2026-12-01

- 下载后的单文件图鉴也会在左上角显示版本号，无需联网。
- The downloaded standalone viewer now shows its version in the upper-left corner, even offline.

## v1.1.0 · 2026-11-30

- A/B 并排对比新增 **25%、50%、75%** 快捷定位。定位后暂停，互换两边保留进度。
- 修正本地预览和文件校验说明。
- Added quick seeks to side-by-side comparisons and corrected the local preview instructions.

[查看本次功能提交 / Feature commit](https://github.com/tb20171017-bit/fps-inspect-atlas/commit/20971606468577f4d11b2fb9db8d919187be3f8a)

## v1.0.0 · 2026-11-30

- 首个 CS2 交互版：22 款刀型，支持环视、切刀、检视、收藏及 A/B 对比。不含《无畏契约》。
- First interactive CS2 edition with 22 knife types, camera controls, equip and inspect actions, favorites, and A/B comparisons.

[查看初版提交 / Initial commit](https://github.com/tb20171017-bit/fps-inspect-atlas/commit/2eabebcbc19223c7280e50c8f346f6496ee1b9dd)
