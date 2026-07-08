# 数据表关系与时间戳/小时汇总说明

## 1. ER 关系图

```mermaid
erDiagram
    HOST_DETAIL ||--o{ DISK_TSAR : "hostid"
    HOST_DETAIL ||--o{ PREF_TSAR : "hostid"
    MOD_DETAIL ||--o{ DISK_TSAR : "mod"
    MOD_DETAIL ||--o{ PREF_TSAR : "mod"
```

### 关系说明
- [host_detail.txt](host_detail.txt) 是主机维度表，hostid 是主键。
- [mod_detail.txt](mod_detail.txt) 是指标维度表，mod 是主键。
- [disk_tsar.txt](disk_tsar.txt) 和 [pref_tsar.txt](pref_tsar.txt) 是事实表，记录某个主机在某个时间点上的指标值。
- 关联关系是：
  - host_detail.hostid -> disk_tsar.hostid
  - host_detail.hostid -> pref_tsar.hostid
  - mod_detail.mod -> disk_tsar.mod
  - mod_detail.mod -> pref_tsar.mod

## 2. 时间戳解析

示例：
- 输入时间戳：1782835200000
- UTC：2026-06-30 16:00
- Asia/Shanghai：2026-07-01 00:00

### 解析方法
```python
from datetime import datetime, timezone, timedelta

ts = 1782835200000
dt_utc = datetime.fromtimestamp(ts / 1000, tz=timezone.utc)
dt_local = dt_utc + timedelta(hours=8)
print(dt_utc.strftime('%Y-%m-%d %H:%M'))
print(dt_local.strftime('%Y-%m-%d %H:%M'))
```

## 3. 按小时汇总

对事实表按小时聚合时，可以统计：
- count：该小时内的采样数
- avg：平均值
- max：最大值

### 示例逻辑
```python
from collections import defaultdict
from datetime import datetime, timezone

groups = defaultdict(list)
for row in rows:
    hour = datetime.fromtimestamp(int(row['ts']) / 1000, tz=timezone.utc).strftime('%Y-%m-%d %H:00')
    groups[(hour, row['mod'])].append(float(row['value']))
```

### 示例结果
- disk_tsar 中某一小时内，sda_write 的采样数、平均值和最大值会被汇总出来。
- pref_tsar 中某一小时内，cpu_usage 等指标也会按相同方式汇总。
