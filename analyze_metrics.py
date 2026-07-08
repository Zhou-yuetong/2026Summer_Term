import csv
import os
from collections import defaultdict
from datetime import datetime, timedelta, timezone

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


def read_table(name: str):
    path = os.path.join(BASE_DIR, f"{name}.txt")
    with open(path, "r", encoding="utf-8") as fh:
        return list(csv.DictReader(fh, delimiter="\t"))


def build_er_diagram() -> str:
    return """
```mermaid
erDiagram
    HOST_DETAIL ||--o{ DISK_TSAR : "hostid"
    HOST_DETAIL ||--o{ PREF_TSAR : "hostid"
    MOD_DETAIL ||--o{ DISK_TSAR : "mod"
    MOD_DETAIL ||--o{ PREF_TSAR : "mod"

    HOST_DETAIL {
        string hostid PK
        string hostname
        string owner
        string model
        string location1
        string location2
    }

    MOD_DETAIL {
        string mod PK
        string type
        string desc
        string unit
        string tag
    }

    DISK_TSAR {
        bigint ts
        string hostid FK
        string type
        string mod FK
        float value
        string tag
    }

    PREF_TSAR {
        bigint ts
        string hostid FK
        string type
        string mod FK
        float value
        string tag
    }
```
"""


def parse_ts(ms: int) -> dict:
    dt_utc = datetime.fromtimestamp(ms / 1000, tz=timezone.utc)
    dt_local = dt_utc + timedelta(hours=8)
    return {
        "ms": ms,
        "utc": dt_utc.strftime("%Y-%m-%d %H:%M"),
        "local": dt_local.strftime("%Y-%m-%d %H:%M"),
    }


def hourly_summary(rows, metric_name: str):
    groups = defaultdict(list)
    for row in rows:
        ts = int(row["ts"])
        mod = row["mod"]
        value = float(row["value"])
        dt_utc = datetime.fromtimestamp(ts / 1000, tz=timezone.utc)
        hour = dt_utc.strftime("%Y-%m-%d %H:00")
        groups[(hour, mod)].append(value)

    summary = []
    for (hour, mod), values in sorted(groups.items()):
        summary.append({
            "hour": hour,
            "metric": mod,
            "count": len(values),
            "avg": round(sum(values) / len(values), 2),
            "max": round(max(values), 2),
        })

    print(f"\n[{metric_name}] 每小时汇总示例")
    for item in summary[:10]:
        print(item)
    return summary


def main() -> None:
    host_detail = read_table("host_detail")
    mod_detail = read_table("mod_detail")
    disk_tsar = read_table("disk_tsar")
    pref_tsar = read_table("pref_tsar")

    print("=== 1. ER 关系说明 ===")
    print("- host_detail 是主机维度表，hostid 是主键")
    print("- mod_detail 是指标维度表，mod 是主键")
    print("- disk_tsar / pref_tsar 是事实表，记录每个主机在某个时间点上的指标值")
    print("- 关系为：")
    print("  host_detail.hostid -> disk_tsar.hostid")
    print("  host_detail.hostid -> pref_tsar.hostid")
    print("  mod_detail.mod -> disk_tsar.mod")
    print("  mod_detail.mod -> pref_tsar.mod")
    print(build_er_diagram())

    print("=== 2. 时间戳解析 ===")
    sample = 1782835200000
    info = parse_ts(sample)
    print(f"示例时间戳 {sample} -> UTC: {info['utc']}")
    print(f"示例时间戳 {sample} -> Asia/Shanghai: {info['local']}")

    print("=== 3. 按小时汇总 ===")
    hourly_summary(disk_tsar, "disk_tsar")
    hourly_summary(pref_tsar, "pref_tsar")

    print("\n=== 4. 关键代码片段 ===")
    print("""
# 1) 毫秒时间戳转人类可读时间
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

dt_utc = datetime.fromtimestamp(ts / 1000, tz=timezone.utc)
dt_local = dt_utc.astimezone(ZoneInfo("Asia/Shanghai"))

# 2) 按小时汇总
from collections import defaultdict

groups = defaultdict(list)
for row in rows:
    hour = datetime.fromtimestamp(int(row['ts'])/1000, tz=timezone.utc).strftime('%Y-%m-%d %H:00')
    groups[(hour, row['mod'])].append(float(row['value']))
""")


if __name__ == "__main__":
    main()
