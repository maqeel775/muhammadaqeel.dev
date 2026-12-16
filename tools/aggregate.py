"""Prepare compact public report data. Run from the repo root with the two source files."""
import csv
import io
import json
import sys
import zipfile
from collections import defaultdict
from datetime import datetime, date
from pathlib import Path


def empty():
    return [[0, 0, 0] for _ in range(12)]


def shipments(path):
    # Each notification may span multiple line items. Omit inconsistent records.
    notifications = defaultdict(set)
    with open(path, encoding="latin1") as records:
        for row in csv.DictReader(records):
            notifications[row['ASN/DN #']].add((
                row['Scheduled Delivery Date'], row['Delivered to Client Date'], row['Shipment Mode']))
    result = defaultdict(empty)
    for values in notifications.values():
        if len(values) != 1:
            continue
        scheduled, actual, mode = next(iter(values))
        planned = datetime.strptime(scheduled, '%d-%b-%y')
        if planned.year != 2014:
            continue
        days = (datetime.strptime(actual, '%d-%b-%y') - planned).days
        bucket = result[mode][planned.month-1]
        bucket[0] += 1
        bucket[1] += int(days <= 0)
        bucket[2] += int(days > 0)
    return dict(sorted(result.items()))


def incidents(path):
    # One Closed record per ticket. Use the maximum observed reopen/reassignment counts.
    closed, counts = {}, defaultdict(lambda: [0, 0])
    with zipfile.ZipFile(path) as archive:
        rows = io.TextIOWrapper(archive.open('incident_event_log.csv'), encoding='utf8')
        for row in csv.DictReader(rows):
            key = row['number']
            counts[key][0] = max(counts[key][0], int(row['reopen_count']))
            counts[key][1] = max(counts[key][1], int(row['reassignment_count']))
            if row['incident_state'] == 'Closed':
                closed[key] = (row['opened_at'], row['priority'].split(' - ')[1])
    result = {name: empty() for name in ['Critical', 'High', 'Moderate', 'Low']}
    for key, (opened, priority) in closed.items():
        day = datetime.strptime(opened.split()[0], '%d/%m/%Y').date()
        week = (day - date(2016, 3, 7)).days // 7
        if 0 <= week < 12:
            bucket = result[priority][week]
            bucket[0] += 1
            bucket[1] += int(counts[key][0] > 0)
            bucket[2] += int(counts[key][1] > 0)
    return result


if __name__ == '__main__':
    data = {'logistics': shipments(sys.argv[1]), 'helpdesk': incidents(sys.argv[2])}
    Path('src/metrics.json').write_text(json.dumps(data) + '\n')
