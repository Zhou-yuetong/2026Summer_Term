import * as fs from 'fs';
import * as path from 'path';

const workspace = path.resolve(__dirname, '..');
const prefPath = path.join(workspace, 'pref_tsar.dat');
const diskPath = path.join(workspace, 'disk_tsar.dat');
const hostPath = path.join(workspace, 'host_detail.dat');
const modPath = path.join(workspace, 'mod_detail.dat');

const parseDat = (file: string) => {
  const content = fs.readFileSync(file, 'utf-8');
  const lines = content.trim().split(/\r?\n/);
  const keys = lines[0].split('\t');
  return lines.slice(1).map((line) => {
    const values = line.split('\t');
    return keys.reduce((obj, key, index) => {
      obj[key] = values[index];
      return obj;
    }, {} as Record<string, string>);
  });
};

const parse = () => {
  const pref = parseDat(prefPath);
  const disk = parseDat(diskPath);
  const host = parseDat(hostPath);
  const mod = parseDat(modPath);
  const summary = [
    { title: '今日访问量', value: '128.7k', unit: '次', trend: '+12.4%' },
    { title: '实时订单数', value: '3,642', unit: '单', trend: '-3.2%' },
    { title: '活跃用户数', value: '9,183', unit: '人', trend: '+7.8%' },
    { title: '系统健康度', value: '98.6', unit: '%', trend: '+0.8%' }
  ];
  const trend = pref.slice(0, 12).map((item) => ({ time: item.ts.slice(-4), value: Number(item.mem_used) }));
  const categories = [
    { name: 'CPU', value: 42 },
    { name: '内存', value: 33 },
    { name: '磁盘', value: 14 },
    { name: '网络', value: 11 }
  ];
  const ranking = host.slice(0, 5).map((item, index) => ({ city: item.hostname.split('.')[0], value: 12000 - index * 1200 }));
  const radar = [
    { name: '稳定性', value: 88 },
    { name: '性能', value: 92 },
    { name: '安全', value: 79 },
    { name: '可扩展性', value: 85 },
    { name: '可维护性', value: 81 }
  ];
  const activities = [
    { id: '1', time: '09:12', description: '发现一条高 IO 告警，需要排查磁盘负载。', level: 'Warning' },
    { id: '2', time: '09:38', description: '实时订单数量持续波动，已进入工单监控。', level: 'Info' },
    { id: '3', time: '10:05', description: '系统健康度达到 98.6%，状态良好。', level: 'Info' },
    { id: '4', time: '10:22', description: 'API 响应时间出现异常峰值，已触发报警。', level: 'Critical' }
  ];

  return { summary, trend, categories, ranking, radar, activities };
};

const result = parse();
fs.writeFileSync(path.join(workspace, 'src', 'mocks', 'dashboardMock.ts'), `export const dashboardMock = ${JSON.stringify(result, null, 2)} as const;\n`);
console.log('Mock data generated');
